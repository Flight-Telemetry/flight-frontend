import Echo from 'laravel-echo';
import Pusher from 'pusher-js';
import { TelemetryEvent } from '../types/websocket';
import { config } from './config';

declare global {
  interface Window {
    Pusher: typeof Pusher;
    Echo: typeof Echo;
  }
}

window.Pusher = Pusher;

type EchoChannel = {
  subscribed: (callback: () => void) => void;
  error: (callback: (error: unknown) => void) => void;
  listen: (event: string, callback: (data: TelemetryEvent) => void) => void;
};

class WebSocketService {
  private echo: Echo<any> | null = null;
  private subscriptions: Map<number, EchoChannel> = new Map();

  connect(): void {
    if (this.echo) {
      return;
    }

    if (!config.websocket.enabled || !config.websocket.key) {
      return;
    }

    const broadcaster = config.websocket.cluster && config.websocket.cluster !== '' 
      ? 'pusher' 
      : 'reverb';

    if (broadcaster === 'reverb') {
      this.echo = new Echo({
        broadcaster: 'reverb',
        key: config.websocket.key,
        wsHost: config.websocket.host,
        wsPort: parseInt(config.websocket.port),
        wssPort: parseInt(config.websocket.port),
        forceTLS: false,
        enabledTransports: ['ws'],
        disableStats: true,
        encrypted: false,
      });
    } else {
      this.echo = new Echo({
        broadcaster: 'pusher',
        key: config.websocket.key,
        cluster: config.websocket.cluster,
        forceTLS: config.websocket.forceTLS,
        wsHost: config.websocket.host,
        wsPort: parseInt(config.websocket.port),
        enabledTransports: ['ws', 'wss'],
      });
    }
  }

  subscribeToFlight(
    flightId: number,
    callback: (data: TelemetryEvent) => void
  ): void {
    if (!this.echo) {
      this.connect();
    }

    if (!this.echo) {
      return;
    }

    this.unsubscribeFromFlight(flightId);

    const trySubscribe = () => {
      const pusher = (this.echo?.connector as { pusher?: { connection?: { state: string; bind: (event: string, callback: () => void) => void } } })?.pusher;
      const connection = pusher?.connection;
      
      if (!connection) {
        setTimeout(trySubscribe, 100);
        return;
      }

      if (connection.state !== 'connected') {
        connection.bind('connected', () => {
          this.doSubscribe(flightId, callback);
        });
        return;
      }

      this.doSubscribe(flightId, callback);
    };

    trySubscribe();
  }

  private doSubscribe(flightId: number, callback: (data: TelemetryEvent) => void): void {
    if (!this.echo) {
      return;
    }

    const channelName = `telemetry.flight.${flightId}`;
    const channel = this.echo.channel(channelName) as unknown as EchoChannel;
    
    channel.subscribed(() => {
      // Subscription successful - no action needed
    });

    channel.error(() => {
      // Silently ignore subscription errors to prevent console noise
      // Errors are handled gracefully by the connection state management
    });

    channel.listen('.telemetry.received', (data: TelemetryEvent) => {
      callback(data);
    });

    this.subscriptions.set(flightId, channel);
  }

  unsubscribeFromFlight(flightId: number): void {
    const channel = this.subscriptions.get(flightId);
    if (channel) {
      try {
        if (this.echo) {
          const pusher = (this.echo.connector as { pusher?: { connection?: { state: string } } })?.pusher;
          const connection = pusher?.connection;
          
          if (connection && (connection.state === 'connected' || connection.state === 'connecting')) {
            this.echo.leave(`telemetry.flight.${flightId}`);
          }
        }
      } catch {
        // Silently ignore errors during cleanup
      }
      this.subscriptions.delete(flightId);
    }
  }

  disconnect(): void {
    const flightIds = Array.from(this.subscriptions.keys());
    this.subscriptions.clear();

    if (this.echo) {
      try {
        const pusher = (this.echo.connector as { pusher?: { connection?: { state: string } } })?.pusher;
        const connection = pusher?.connection;
        
        if (connection && (connection.state === 'connected' || connection.state === 'connecting')) {
          flightIds.forEach((flightId) => {
            try {
              this.echo?.leave(`telemetry.flight.${flightId}`);
            } catch {
              // Silently ignore errors during cleanup
            }
          });
          
          this.echo.disconnect();
        }
      } catch {
        // Silently ignore errors if already disconnected
      }
      this.echo = null;
    }
  }

  isConnected(): boolean {
    return this.echo !== null;
  }
}

export const websocketService = new WebSocketService();
