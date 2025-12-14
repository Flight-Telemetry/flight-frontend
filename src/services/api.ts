import axios, { AxiosInstance, AxiosError } from 'axios';
import { Flight } from '../types/flight';
import { ApiError } from '../types/api';
import { config } from './config';

class ApiService {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: config.api.baseURL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
    });

    this.setupInterceptors();
  }

  private setupInterceptors(): void {
    // Request interceptor
    this.client.interceptors.request.use(
      (config) => config,
      (error) => Promise.reject(error)
    );

    // Response interceptor
    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        const apiError: ApiError = {
          message: error.message || 'An error occurred',
          status: error.response?.status,
        };
        return Promise.reject(apiError);
      }
    );
  }

  async getFlights(): Promise<Flight[]> {
    try {
      const response = await this.client.get<Flight[]>(config.api.flightsEndpoint);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw {
          message: error.message || 'Failed to fetch flights',
          status: error.response?.status,
        } as ApiError;
      }
      throw error;
    }
  }
}

export const apiService = new ApiService();


