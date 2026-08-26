# Local Development Setup Guide

## Overview

This project is an Expo + React Native application using TypeScript and Expo Router.
It supports Android, iOS, and Web local development.

## Tech Stack

- TypeScript
- React 19
- React Native 0.83
- Expo SDK 55
- Expo Router
- EAS (build profiles)

## Prerequisites

- macOS
- Node.js (LTS recommended)
- Yarn
- Java JDK 17 (required for Android build)
- Android Studio with Android SDK (for Android)
- Xcode + iOS Simulator (for iOS)
- Optional: Deno (used by project lint/format scripts)

## Required Local Configuration

1. Install dependencies:

   - `yarn install`

2. Create local environment file:
   - Create `.env.ci` in project root
   - Minimum required value:

```env
FLAVOR=dev
```

Notes:

- Valid FLAVOR values: `dev`, `stg`, `prod`
- FLAVOR is required by app configuration
- Slack variables are not required for local run (only CI/CD notifications/uploads)

## How to Run Locally

Recommended wrapper commands:

- Android: `./run start.a`
- iOS: `./run start.i`
- Web: `./run start.w`

Alternative package scripts:

- `yarn android`
- `yarn ios`
- `yarn web`
- `yarn start`

## Android Setup Details

1. Ensure JDK 17 is active:

```bash
export JAVA_HOME=$(/usr/libexec/java_home -v 17)
export PATH="$JAVA_HOME/bin:$PATH"
```

2. Ensure Android SDK is detected.

Option A: set environment variables

```bash
export ANDROID_HOME=$HOME/Library/Android/sdk
export ANDROID_SDK_ROOT=$HOME/Library/Android/sdk
```

Option B: set Android local properties

File: `android/local.properties`

```properties
sdk.dir=/Users/<your-user>/Library/Android/sdk
```

3. Start an emulator or connect a physical device before running:

```bash
./run start.a
```

## iOS Setup Details

1. Install and open Xcode at least once
2. Install iOS Simulator via Xcode
3. Run:

```bash
./run start.i
```

## Web Setup Details

```bash
./run start.w
```

## Useful Development Commands

- Type check: `./run typecheck`
- Unit tests: `./run test`
- Lint: `./run lint`
- Format: `./run format`

## Troubleshooting

Problem: Build failed with Java or toolchain errors

- Cause: Gradle is running on unsupported Java version
- Fix: Use JDK 17 and set `JAVA_HOME` accordingly

Problem: SDK location not found

- Cause: Android SDK path not configured
- Fix: Set `ANDROID_HOME` or `ANDROID_SDK_ROOT`, or configure `android/local.properties`

Problem: No Android connected device found

- Cause: No emulator/device is running
- Fix: Start emulator or connect a phone with USB debugging enabled

Problem: `emulator -list-avds` returns command not found

- Cause: Android emulator binary is not in PATH
- Fix: Add emulator tools to PATH, or start emulator from Android Studio Device Manager

## Optional CI/CD Variables (Not Required for Local Run)

- `EXPO_TOKEN`
- `SLACK_CHANNEL`
- `SLACK_TOKEN`
