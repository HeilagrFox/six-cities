import {ConfigProvider} from 'antd';
import {CityName} from './types';
import {mockOffers, mockUser} from './mocks';
import {MainPage} from './pages';

function App() {
  return (
    <ConfigProvider
      theme={{token: {
        colorPrimary: '#2f6fd6',
        colorInfo: '#2f6fd6',
        borderRadius: 8,
        fontFamily: 'system-ui, sans-serif',
      }}}
    >
      <MainPage offers={mockOffers} activeCity={CityName.Amsterdam} user={mockUser} />
    </ConfigProvider>
  );
}

export default App;
