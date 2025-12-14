import { FlightProvider } from './context/FlightProvider';
import { Layout } from './components/layout/Layout';
import { FlightList } from './components/flight/FlightList';

export function App() {
  return (
    <FlightProvider>
      <Layout>
        <FlightList />
      </Layout>
    </FlightProvider>
  );
}
