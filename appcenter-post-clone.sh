#!/usr/bin/env bash

echo "STORYBOOK_START=$STORYBOOK_START" >> .env
echo "REACT_API_URL=$REACT_API_URL" >> .env
echo "GRANT_TYPE=$GRANT_TYPE" >> .env
echo "SCOPE=$SCOPE" >> .env
echo "USERNAME=$USERNAME" >> .env
echo "PASSWORD=$PASSWORD" >> .env
echo "GUEST_CREDENTIALS=$GUEST_CREDENTIALS" >> .env
echo "GRANT_TYPE_REFRESH=$GRANT_TYPE_REFRESH" >> .env
echo "STRIPE_API_URL=$STRIPE_API_URL" >> .env
echo "STRIPE_CREDENTIALS=$STRIPE_CREDENTIALS" >> .env
echo "APP_SCHEME=$APP_SCHEME" >> .env
echo "GOOGLE_CLIENT_ID_IOS=$GOOGLE_CLIENT_ID_IOS" >> .env
echo "GOOGLE_CLIENT_ID_ANDROID=$GOOGLE_CLIENT_ID_ANDROID" >> .env
echo "EMAIL_URL=$EMAIL_URL" >> .env
echo "SENTRY_API_URL=$SENTRY_API_URL" >> .env
echo "ENV=$ENV" >> .env
echo "MAP_TOKEN=$MAP_TOKEN" >> .env
echo "MAP_STYLES=$MAP_STYLES" >> .env
echo "APPLE_MERCHANT=$APPLE_MERCHANT" >> .env
echo "GOOGLE_MERCHANT=$GOOGLE_MERCHANT" >> .env
echo "ANDROID_PAY_MODE=$ANDROID_PAY_MODE" >> .env
echo "APPLE_STORE_ID=$APPLE_STORE_ID" >> .env
echo "GOOGLE_PACKAGE_NAME=$GOOGLE_PACKAGE_NAME" >> .env
echo "EMAIL_GET_APP=$EMAIL_GET_APP" >> .env
echo "API_VERSION_MAJOR=$API_VERSION_MAJOR" >> .env
echo "UNIVERSAL_LINK_URL=$UNIVERSAL_LINK_URL" >> .env



echo "Uninstalling all CocoaPods versions"
sudo gem uninstall cocoapods --all --executables

COCOAPODS_VER=`sed -n -e 's/^COCOAPODS: \([0-9.]*\)/\1/p' ios/Podfile.lock`

echo "Installing CocoaPods version $COCOAPODS_VER"
sudo gem install cocoapods -v $COCOAPODS_VER