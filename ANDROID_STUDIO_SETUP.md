# Android Studio Setup Guide

This guide will help you set up and run the UDX Mobile project in Android Studio.

## Prerequisites

1. **Android Studio** - Download and install the latest version from [developer.android.com](https://developer.android.com/studio)
2. **Java Development Kit (JDK)** - Version 11 or higher
3. **Android SDK** - Install through Android Studio
4. **Node.js** - Version 16 or higher
5. **npm** - Usually comes with Node.js

## Installation Steps

### 1. Install Android Studio

#### On Ubuntu/Debian:
```bash
# Download Android Studio
wget https://redirector.gvt1.com/edgedl/android/studio/ide-zips/2023.1.1.26/android-studio-2023.1.1.26-linux.tar.gz

# Extract to /opt
sudo tar -xzf android-studio-2023.1.1.26-linux.tar.gz -C /opt

# Create desktop shortcut
cat > ~/.local/share/applications/android-studio.desktop << EOF
[Desktop Entry]
Version=1.0
Type=Application
Name=Android Studio
Comment=Android Studio IDE
Exec=/opt/android-studio/bin/studio.sh
Icon=/opt/android-studio/bin/studio.svg
Categories=Development;IDE;
Terminal=false
EOF

# Make executable
chmod +x ~/.local/share/applications/android-studio.desktop
```

#### On macOS:
Download from [developer.android.com](https://developer.android.com/studio) and install the .dmg file.

#### On Windows:
Download from [developer.android.com](https://developer.android.com/studio) and run the installer.

### 2. Install Android SDK

1. Launch Android Studio
2. Go through the setup wizard
3. In the SDK Setup screen, make sure to install:
   - Android SDK Platform 33 (API Level 33)
   - Android SDK Build-Tools 33.0.0
   - Android SDK Platform-Tools
   - Android Emulator
   - Android SDK Tools

### 3. Set Environment Variables

Add these to your shell profile (`~/.bashrc`, `~/.zshrc`, etc.):

```bash
export ANDROID_HOME=$HOME/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/tools/bin
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

Then reload your shell:
```bash
source ~/.bashrc  # or ~/.zshrc
```

## Setup Steps

### 1. Install Dependencies

First, install the project dependencies:

```bash
npm install
```

### 2. Open Project in Android Studio

1. Launch Android Studio
2. Click "Open an existing Android Studio project"
3. Navigate to your project directory and select the `android` folder
4. Click "OK" to open the project

### 3. Configure Android SDK

1. In Android Studio, go to **File > Settings** (or **Android Studio > Preferences** on macOS)
2. Navigate to **Appearance & Behavior > System Settings > Android SDK**
3. Make sure you have the following installed:
   - Android SDK Platform 33 (API Level 33)
   - Android SDK Build-Tools 33.0.0
   - Android SDK Platform-Tools
   - Android Emulator
   - Android SDK Tools

### 4. Set up Android Virtual Device (AVD)

1. In Android Studio, go to **Tools > AVD Manager**
2. Click "Create Virtual Device"
3. Select a device definition (e.g., Pixel 6)
4. Select a system image (API Level 33 recommended)
5. Click "Finish"

### 5. Build and Run

#### Option 1: Using Android Studio
1. Make sure your AVD is running or a physical device is connected
2. Click the green "Run" button (▶️) in Android Studio
3. Select your target device
4. Wait for the build to complete

#### Option 2: Using Command Line
```bash
# Start Metro bundler
npm start

# In another terminal, run the Android app
npm run android
```

## Alternative: Command Line Only Setup

If you prefer to work without Android Studio, you can use the command line approach:

### 1. Install Android SDK Command Line Tools

```bash
# Download command line tools
wget https://dl.google.com/android/repository/commandlinetools-linux-10406996_latest.zip

# Create SDK directory
mkdir -p $HOME/Android/Sdk

# Extract command line tools
unzip commandlinetools-linux-10406996_latest.zip -d $HOME/Android/Sdk/

# Create proper directory structure
mkdir -p $HOME/Android/Sdk/cmdline-tools/latest
mv $HOME/Android/Sdk/cmdline-tools/* $HOME/Android/Sdk/cmdline-tools/latest/ 2>/dev/null || true

# Set environment variables
export ANDROID_HOME=$HOME/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/cmdline-tools/latest/bin
export PATH=$PATH:$ANDROID_HOME/platform-tools

# Install required SDK components
yes | sdkmanager --licenses
sdkmanager "platform-tools" "platforms;android-33" "build-tools;33.0.0" "emulator" "system-images;android-33;google_apis;x86_64"
```

### 2. Create AVD from Command Line

```bash
# Create AVD
avdmanager create avd -n "Pixel_6_API_33" -k "system-images;android-33;google_apis;x86_64"

# Start emulator
emulator -avd Pixel_6_API_33
```

### 3. Build and Run

```bash
# Start Metro bundler
npm start

# In another terminal, build and run
npm run android
```

## Troubleshooting

### Common Issues

1. **Gradle Build Failed**
   - Clean and rebuild the project: **Build > Clean Project** then **Build > Rebuild Project**
   - Invalidate caches: **File > Invalidate Caches and Restart**

2. **Metro Bundler Issues**
   - Clear Metro cache: `npx react-native start --reset-cache`
   - Clear npm cache: `npm cache clean --force`

3. **SDK Location Issues**
   - Make sure ANDROID_HOME environment variable is set
   - In Android Studio, go to **File > Settings > Appearance & Behavior > System Settings > Android SDK** to verify SDK location
   - Check that `local.properties` file exists in the `android` folder with correct SDK path

4. **Device Not Detected**
   - Enable USB debugging on your device
   - Install device drivers if needed
   - Run `adb devices` to verify device connection

5. **Permission Issues**
   - Make sure gradlew is executable: `chmod +x android/gradlew`
   - Check file permissions in the android directory

### Environment Variables

Make sure these environment variables are set:

```bash
export ANDROID_HOME=$HOME/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/tools/bin
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

### Verify Installation

Check if everything is set up correctly:

```bash
# Check Android SDK
echo $ANDROID_HOME
ls $ANDROID_HOME

# Check adb
adb version

# Check emulator
emulator -list-avds

# Check gradle
cd android && ./gradlew --version
```

## Project Structure

After running `npx expo prebuild`, the following Android-specific files were created:

```
android/
├── app/
│   ├── build.gradle          # App-level build configuration
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── com/universalparks/mobile/
│   │       │       ├── MainActivity.java
│   │       │       └── MainApplication.java
│   │       ├── res/           # Android resources
│   │       └── AndroidManifest.xml
│   └── proguard-rules.pro
├── build.gradle              # Project-level build configuration
├── gradle.properties
├── settings.gradle
├── local.properties          # SDK location (created automatically)
└── gradlew                   # Gradle wrapper
```

## Development Workflow

1. **Start Metro Bundler**: `npm start`
2. **Make changes** to your React Native code
3. **Reload the app** on your device/emulator (shake device or press R twice in terminal)
4. **Build and run** through Android Studio when needed

## Additional Notes

- The project uses Expo modules, so some features may require additional configuration
- For production builds, you'll need to configure signing certificates
- The app package name is `com.universalparks.mobile`
- The main entry point is `index.js` which registers the App component
- The `local.properties` file is automatically created with the correct SDK path

## Support

If you encounter issues:
1. Check the [React Native documentation](https://reactnative.dev/docs/environment-setup)
2. Check the [Expo documentation](https://docs.expo.dev/)
3. Check the [Android Studio documentation](https://developer.android.com/studio/intro)
4. Check the [Android SDK documentation](https://developer.android.com/studio/command-line) 