## Variants
This project will have 3 variants as described below


### Development
The development (dev) variant points to a non-production environment.
It uses the same bundle id/package name as the staging environment.
These builds can be installed directly to a device from a file.
Android will be built to a .apk file and signed with the staging upload key
IOS will be built to a .ipa file and signed with the staging adhoc provisioning profile

### Staging
The staging (stg) variant points to a non-production environment.
This variant shares the same bundle id/package name as the develop but is built and signed differently.
These files can not be installed directly to devices.
Android will be built to a bundle .aab file for upload to the play store to the staging app
IOS will be built to a .ipa file signed with staging app store provisioning profile, to be upload to test flight.

### Production
The production (prod) variant should point to the live production environment.
These files can not be installed directly to devices.
Android will be built to a bundle .aab file for upload to the play store to the production app
IOS will be built to a .ipa file signed with the production app store provisioning profile, to be upload to test flight
