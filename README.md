# Smart Inhaler IoT System 💨

A comprehensive web application for monitoring and managing smart inhaler usage with real-time IoT data integration.

## 🌟 Features

### 🏠 Landing Page
- **Modern Design**: Clean, professional hospital-like theme with blue/white color scheme
- **How It Works**: Visual flow showing FSR Sensor → ESP32 → Wi-Fi → Cloud → Dashboard
- **Features Section**: Real-time monitoring, smart alerts, dose tracking, cloud storage, doctor-patient sync
- **Contact Form**: Integrated contact section with form submission

### 👥 User Management
- **Role-Based Signup**: Choose between Doctor and Patient roles
- **Secure Authentication**: Login/logout functionality with role-based dashboard routing

### 🧑‍⚕️ Doctor Dashboard
- **Patient List**: View all registered patients with their current status
- **Patient Cards**: Display name, last FSR pressure, remaining doses, and alerts
- **Real-time Alerts**: Low dose warnings and FSR pressure alerts
- **Patient Details**: View detailed dose history charts for each patient
- **Report Downloads**: Generate and download patient reports in CSV format

### 👤 Patient Dashboard
- **Live Data**: Real-time FSR sensor values and dose tracking
- **Connection Status**: ESP32 device connection indicator
- **Smart Alerts**: Low dose warnings when ≤10 doses remain
- **Interactive Charts**: FSR pressure trends and dose history visualization
- **Data Tables**: Detailed dose history with alternating row colors
- **Report Export**: Download personal usage reports

### 📊 Reports & Analytics
- **Multiple Report Types**: Usage, Alerts, Patient Summary, Analytics
- **Export Options**: CSV and PDF download functionality
- **Date Range Filters**: Customizable reporting periods
- **Recent Reports**: Access to previously generated reports

### 🔗 IoT Integration
- **ThingSpeak API**: Real-time data fetching from IoT devices
- **ESP32 Support**: Compatible with the provided Arduino code
- **Live Updates**: 5-second polling interval matching device updates
- **Fallback System**: Graceful degradation to simulation data if connection fails

## 🛠️ Technology Stack

- **Frontend**: React 19.1.1 with Vite
- **Charts**: Chart.js with react-chartjs-2
- **Icons**: React Icons (Feather Icons)
- **Routing**: React Router DOM
- **Styling**: Custom CSS with responsive design
- **State Management**: React Hooks (useState, useEffect)

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- ESP32 device with FSR sensor (optional, simulation available)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd smart-inhaler
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure ThingSpeak (Optional)**
   - Edit `src/config/thingspeak.js`
   - Replace `YOUR_CHANNEL_ID` with your ThingSpeak channel ID
   - Replace `YOUR_READ_API_KEY` with your ThingSpeak read API key

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   - Navigate to `http://localhost:5174`

## 🔧 Arduino Setup

The system works with the provided Arduino code that includes:

- **FSR Sensor**: Connected to pin 34
- **OLED Display**: 128x64 SSD1306 display
- **Buzzer**: Connected to pin 23
- **Wi-Fi**: Connects to your network
- **ThingSpeak**: Sends data to field1 (FSR Value) and field2 (Remaining Doses)
- **Telegram**: Optional notifications

### Arduino Configuration
1. Update Wi-Fi credentials in the Arduino code
2. Set your ThingSpeak Write API Key
3. Upload the code to your ESP32
4. Update the web app's ThingSpeak configuration

## 📱 Usage

### For Patients
1. **Sign up** with Patient role
2. **View Dashboard** with real-time FSR data
3. **Monitor Usage** through interactive charts
4. **Receive Alerts** when doses are low
5. **Download Reports** for doctor visits

### For Doctors
1. **Sign up** with Doctor role
2. **Monitor Patients** through the patient list
3. **View Details** with dose history charts
4. **Track Alerts** for patients needing attention
5. **Generate Reports** for clinical analysis

## 🎨 Design Features

- **Responsive Design**: Works on desktop and mobile devices
- **Modern UI**: Clean, professional healthcare interface
- **Live Indicators**: Real-time connection and data status
- **Interactive Charts**: Hover effects and detailed tooltips
- **Smooth Animations**: Transitions and loading states
- **Accessibility**: Proper ARIA labels and keyboard navigation

## 📊 Data Structure

### ThingSpeak Fields
- **Field 1**: FSR Sensor Value (0-4095 range)
- **Field 2**: Remaining Doses (0-15 range)

### Dashboard Metrics
- **FSR Threshold**: 1000 (matches Arduino code)
- **Total Doses**: 15 per inhaler
- **Low Dose Warning**: ≤10 doses
- **Update Interval**: 5 seconds

## 🔒 Security Features

- **Client-side Authentication**: Secure login/logout
- **Role-based Access**: Different dashboards for doctors and patients
- **Data Validation**: Form validation and error handling
- **Secure API Calls**: Error handling for network requests

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

The built files will be in the `dist` directory, ready for deployment to any static hosting service.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Email: support@smartinhaler.com
- Phone: +1 (555) 123-4567

## 🔮 Future Enhancements

- **Mobile App**: React Native companion app
- **Advanced Analytics**: Machine learning predictions
- **Multi-language Support**: Internationalization
- **Offline Mode**: PWA capabilities
- **Voice Alerts**: Audio notifications
- **Wearable Integration**: Smartwatch compatibility
