# Universal Parks Mobile Application

A React Native mobile application that provides the same authentication, authorization, and checkout functionality as the web application, built with Expo and integrated with Auth0 and Okta FGA.

## 🚀 Features

### Authentication & Authorization
- **Auth0 Integration**: Secure authentication using Auth0
- **Okta FGA Integration**: Fine-grained authorization for ticket access
- **Session Management**: Persistent login sessions with secure token storage
- **User Profile Management**: View and edit user information

### Ticket Management
- **Browse Tickets**: View available ticket types and prices
- **FGA Relationships**: Display user's ticket relationships from FGA
- **Shopping Cart**: Add tickets to cart and manage quantities
- **Purchase Flow**: Complete checkout process with payment processing
- **FGA Tuple Creation**: Creates purchase tuples in FGA during checkout

### Ticket Lifecycle
- **Purchase**: Buy tickets and create FGA purchase relationships
- **Claim**: Claim purchased tickets (changes FGA relation from purchased → claimed)
- **Use**: Use claimed tickets (changes FGA relation from claimed → used)
- **Delete**: Remove tickets from FGA completely
- **Share**: Share tickets with other users (planned feature)

### Mobile-Specific Features
- **Responsive Design**: Optimized for mobile devices
- **Touch-Friendly UI**: Large buttons and intuitive navigation
- **Offline Support**: Basic offline functionality
- **Push Notifications**: Ready for ticket reminders and updates

## 📱 Screens

### Authentication Screens
- **Landing Screen**: Welcome page with dynamic content based on auth status
- **Login Screen**: Auth0 authentication flow

### Main App Screens
- **Tickets Screen**: Browse and purchase tickets
- **Profile Screen**: User profile and ticket management
- **Checkout Screen**: Cart review and payment processing
- **Payment Success/Failure**: Payment result screens

## 🛠 Technology Stack

### Core Framework
- **React Native**: Cross-platform mobile development
- **Expo**: Development platform and tools
- **TypeScript**: Type-safe JavaScript

### Navigation
- **React Navigation**: Screen navigation and routing
- **Bottom Tabs**: Main app navigation
- **Stack Navigation**: Authentication and checkout flow

### UI Components
- **React Native Paper**: Material Design components
- **Expo Vector Icons**: Icon library
- **Linear Gradient**: Background gradients

### Authentication & Security
- **Expo Auth Session**: OAuth flow management
- **Expo Secure Store**: Secure token storage
- **Auth0**: Identity provider

### API Integration
- **Axios**: HTTP client for API calls
- **Okta FGA**: Fine-grained authorization
- **REST APIs**: Backend service integration

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (for iOS development)
- Android Studio (for Android development) - See [Android Studio Setup Guide](ANDROID_STUDIO_SETUP.md)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd mobile-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   Create a `.env` file in the root directory:
   ```env
   EXPO_PUBLIC_AUTH0_DOMAIN=your-domain.auth0.com
   EXPO_PUBLIC_AUTH0_CLIENT_ID=your-client-id
   EXPO_PUBLIC_AUTH0_AUDIENCE=https://api.us1.fga.dev/
   EXPO_PUBLIC_FGA_API_URL=https://api.fga.us
   EXPO_PUBLIC_FGA_STORE_ID=your-store-id
   EXPO_PUBLIC_FGA_CLIENT_ID=your-fga-client-id
   EXPO_PUBLIC_FGA_CLIENT_SECRET=your-fga-client-secret
   EXPO_PUBLIC_FGA_TOKEN_ISSUER=your-token-issuer
   ```

4. **Start the development server**
   ```bash
   npm start
   ```

5. **Run on device/simulator**
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app for physical device

### Running on Android Studio

For a full Android development experience with Android Studio:

1. **Quick Setup** (Linux only):
   ```bash
   ./setup-android.sh
   ```

2. **Manual Setup**: Follow the [Android Studio Setup Guide](ANDROID_STUDIO_SETUP.md)

3. **Open in Android Studio**:
   - Launch Android Studio
   - Open the `android` folder from this project
   - Build and run the project

4. **Command Line**:
   ```bash
   # Start Metro bundler
   npm start
   
   # In another terminal, run on Android
   npm run android
   ```

## 📁 Project Structure

```
mobile-app/
├── App.tsx                 # Main app component
├── app.json               # Expo configuration
├── package.json           # Dependencies
├── src/
│   ├── components/        # Reusable components
│   ├── contexts/          # React contexts
│   │   ├── AuthContext.tsx    # Authentication state
│   │   └── CartContext.tsx    # Shopping cart state
│   ├── screens/           # Screen components
│   │   ├── LandingScreen.tsx
│   │   ├── LoginScreen.tsx
│   │   ├── TicketsScreen.tsx
│   │   ├── ProfileScreen.tsx
│   │   ├── CheckoutScreen.tsx
│   │   ├── PaymentSuccessScreen.tsx
│   │   └── PaymentFailureScreen.tsx
│   └── services/          # API services
│       └── FGAService.ts  # FGA integration
└── assets/               # Images and static files
```

## 🔐 Authentication Flow

1. **App Launch**: Check for existing session
2. **Login**: Auth0 OAuth flow with Expo Auth Session
3. **Token Exchange**: Exchange authorization code for tokens
4. **Profile Fetch**: Get user profile from Auth0
5. **Session Storage**: Store tokens securely with Expo Secure Store
6. **API Headers**: Set authorization headers for API calls

## 🎫 FGA Integration

### Ticket Relationships
The app integrates with Okta FGA to manage ticket relationships:

- **can_view**: Users who can view ticket information
- **purchased**: Users who have purchased tickets
- **claimed**: Users who have claimed their tickets
- **used**: Users who have used their tickets

### FGA Operations
- **List Objects**: Get user's ticket relationships
- **Create Tuples**: Create purchase relationships during checkout
- **Update Relations**: Change ticket status (purchase → claim → use)
- **Delete Tuples**: Remove tickets from FGA

## 🛒 Shopping Cart

### Features
- **Add to Cart**: Add tickets with quantity management
- **Cart Persistence**: Cart state maintained across app sessions
- **Cart Badge**: Visual indicator of cart items
- **Floating Cart Button**: Quick access to checkout
- **Remove Items**: Remove items from cart

### Cart Context
The cart state is managed using React Context:
- `addToCart()`: Add ticket to cart
- `removeFromCart()`: Remove ticket from cart
- `clearCart()`: Clear all items
- `getTotal()`: Calculate total price
- `getCartCount()`: Get number of items

## 💳 Checkout Process

1. **Cart Review**: Display selected tickets and total
2. **Payment Form**: Collect payment information
3. **FGA Tuple Creation**: Create purchase tuples for each ticket
4. **Payment Processing**: Process payment (mock implementation)
5. **Success/Failure**: Display result and clear cart

## 📱 Mobile Optimizations

### Performance
- **Lazy Loading**: Load screens on demand
- **Image Optimization**: Optimized images for mobile
- **Memory Management**: Efficient state management

### User Experience
- **Touch Targets**: Large, accessible touch targets
- **Swipe Gestures**: Intuitive navigation gestures
- **Loading States**: Visual feedback during operations
- **Error Handling**: User-friendly error messages

### Responsive Design
- **Flexible Layouts**: Adapt to different screen sizes
- **Safe Areas**: Respect device safe areas
- **Orientation Support**: Portrait and landscape modes

## 🔧 Development

### Code Style
- **TypeScript**: Strict type checking
- **ESLint**: Code linting and formatting
- **Prettier**: Code formatting

### Testing
- **Unit Tests**: Component and service testing
- **Integration Tests**: API integration testing
- **E2E Tests**: End-to-end user flow testing

### Debugging
- **React Native Debugger**: Debug React Native apps
- **Expo DevTools**: Development tools and debugging
- **Flipper**: Mobile app debugging platform

## 🚀 Deployment

### Expo Build
```bash
# Build for iOS
expo build:ios

# Build for Android
expo build:android
```

### App Store Deployment
1. **Build Production**: Create production builds
2. **App Store Connect**: Upload to App Store Connect
3. **TestFlight**: Internal testing
4. **App Store**: Public release

### Play Store Deployment
1. **Build APK/AAB**: Create Android builds
2. **Google Play Console**: Upload to Play Console
3. **Internal Testing**: Internal testing track
4. **Production**: Public release

## 🔒 Security

### Token Management
- **Secure Storage**: Tokens stored with Expo Secure Store
- **Token Refresh**: Automatic token refresh
- **Token Validation**: Validate tokens before API calls

### API Security
- **HTTPS**: All API calls use HTTPS
- **Authorization Headers**: Bearer token authentication
- **Input Validation**: Validate all user inputs

### Data Protection
- **PII Handling**: Secure handling of personal information
- **Data Encryption**: Encrypt sensitive data
- **Privacy Compliance**: GDPR and privacy compliance

## 🤝 Contributing

1. **Fork the repository**
2. **Create feature branch**: `git checkout -b feature/new-feature`
3. **Commit changes**: `git commit -am 'Add new feature'`
4. **Push to branch**: `git push origin feature/new-feature`
5. **Submit pull request**

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- **Documentation**: Check the project documentation
- **Issues**: Create an issue on GitHub
- **Email**: Contact the development team

## 🔄 Updates

### Version History
- **v1.0.0**: Initial release with core functionality
- **v1.1.0**: Added FGA integration
- **v1.2.0**: Enhanced ticket management features

### Roadmap
- **Ticket Sharing**: Share tickets with other users
- **Push Notifications**: Real-time ticket updates
- **Offline Mode**: Enhanced offline functionality
- **Biometric Auth**: Fingerprint/face recognition
- **Apple Pay/Google Pay**: Native payment integration 