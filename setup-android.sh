#!/bin/bash

# UDX Mobile Android Setup Script
# This script helps set up the Android development environment

set -e

echo "🚀 UDX Mobile Android Setup Script"
echo "=================================="

# Check if running on Linux
if [[ "$OSTYPE" != "linux-gnu"* ]]; then
    echo "❌ This script is designed for Linux. Please follow the manual setup instructions in ANDROID_STUDIO_SETUP.md"
    exit 1
fi

# Check if wget is available
if ! command -v wget &> /dev/null; then
    echo "❌ wget is not installed. Please install it first:"
    echo "   sudo apt update && sudo apt install wget"
    exit 1
fi

# Check if unzip is available
if ! command -v unzip &> /dev/null; then
    echo "❌ unzip is not installed. Please install it first:"
    echo "   sudo apt update && sudo apt install unzip"
    exit 1
fi

echo "📦 Installing Android SDK Command Line Tools..."

# Create SDK directory
ANDROID_HOME="$HOME/Android/Sdk"
mkdir -p "$ANDROID_HOME"

# Download command line tools
echo "⬇️  Downloading Android SDK Command Line Tools..."
wget -q --show-progress https://dl.google.com/android/repository/commandlinetools-linux-10406996_latest.zip -O /tmp/commandlinetools.zip

# Extract command line tools
echo "📂 Extracting Android SDK Command Line Tools..."
unzip -q /tmp/commandlinetools.zip -d "$ANDROID_HOME/"

# Create proper directory structure
mkdir -p "$ANDROID_HOME/cmdline-tools/latest"
mv "$ANDROID_HOME/cmdline-tools/"* "$ANDROID_HOME/cmdline-tools/latest/" 2>/dev/null || true

# Set environment variables
export ANDROID_HOME="$ANDROID_HOME"
export PATH="$PATH:$ANDROID_HOME/cmdline-tools/latest/bin"
export PATH="$PATH:$ANDROID_HOME/platform-tools"

# Add to shell profile
SHELL_PROFILE="$HOME/.bashrc"
if [[ -f "$HOME/.zshrc" ]]; then
    SHELL_PROFILE="$HOME/.zshrc"
fi

echo "🔧 Setting up environment variables..."

# Add environment variables to shell profile if not already present
if ! grep -q "ANDROID_HOME" "$SHELL_PROFILE"; then
    cat >> "$SHELL_PROFILE" << EOF

# Android SDK
export ANDROID_HOME=\$HOME/Android/Sdk
export PATH=\$PATH:\$ANDROID_HOME/cmdline-tools/latest/bin
export PATH=\$PATH:\$ANDROID_HOME/platform-tools
export PATH=\$PATH:\$ANDROID_HOME/emulator
export PATH=\$PATH:\$ANDROID_HOME/tools
export PATH=\$PATH:\$ANDROID_HOME/tools/bin
EOF
    echo "✅ Environment variables added to $SHELL_PROFILE"
else
    echo "ℹ️  Environment variables already present in $SHELL_PROFILE"
fi

# Install required SDK components
echo "📱 Installing Android SDK components..."
yes | sdkmanager --licenses > /dev/null 2>&1 || true
sdkmanager "platform-tools" "platforms;android-33" "build-tools;33.0.0" "emulator" "system-images;android-33;google_apis;x86_64"

# Create AVD
echo "📱 Creating Android Virtual Device..."
avdmanager create avd -n "Pixel_6_API_33" -k "system-images;android-33;google_apis;x86_64" --force

# Update local.properties
echo "🔧 Updating local.properties..."
echo "sdk.dir=$ANDROID_HOME" > android/local.properties

# Make gradlew executable
chmod +x android/gradlew

echo ""
echo "✅ Android SDK setup complete!"
echo ""
echo "📋 Next steps:"
echo "1. Reload your shell: source $SHELL_PROFILE"
echo "2. Start the emulator: emulator -avd Pixel_6_API_33"
echo "3. In another terminal, start Metro: npm start"
echo "4. Build and run the app: npm run android"
echo ""
echo "📖 For more detailed instructions, see ANDROID_STUDIO_SETUP.md"
echo ""
echo "🔍 To verify the setup, run:"
echo "   echo \$ANDROID_HOME"
echo "   adb version"
echo "   emulator -list-avds"
echo "   cd android && ./gradlew --version" 