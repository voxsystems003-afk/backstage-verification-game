# IP and release checklist

Complete this checklist before merging a substantial external contribution or publishing a release. Record the reviewer and commit/release identifier in the pull request or release notes.

## Intake and provenance

- [ ] The contributor or source author is identified.
- [ ] The contributor confirms that they created the material or have permission to submit it.
- [ ] Employer, client, university, or sponsor ownership obligations have been checked where relevant.
- [ ] Third-party code, images, fonts, icons, datasets, snippets, and documentation are listed with source and license.
- [ ] No material subject to an NDA, employment restriction, customer agreement, or another party's trade secret has been submitted.

## License and attribution

- [ ] The file's intended license is clear from the root license or an explicit file/directory notice.
- [ ] The contribution is compatible with the license under which it will be published.
- [ ] Required copyright, attribution, and NOTICE files are preserved.
- [ ] No new contributor is being told that copyright transfers to the project unless a separate signed agreement actually says so.
- [ ] No proprietary or dual-licensing rights are assumed from a normal PR or DCO sign-off.

## Confidentiality and security

- [ ] No passwords, API keys, signing keys, tokens, certificates, private endpoints, or production configuration are present.
- [ ] No customer records, personal data, private logs, or confidential datasets are present.
- [ ] Secret scanning and dependency/security checks have been run where available.
- [ ] Generated artifacts and test fixtures have been checked for embedded sensitive values.
- [ ] Public documentation does not reveal a private operational dependency that would compromise the service.

## Commercial and brand boundary

- [ ] New files are correctly classified as public contract, public example, public code, documentation, brand asset, private asset, or third-party material.
- [ ] Public interfaces can be implemented without privileged source or service credentials.
- [ ] The change does not imply endorsement, certification, or official status without authorization.
- [ ] Any new paid service claim is backed by an actual service description, price/terms, and operational capability.
- [ ] Any trademark or certification mark use has been checked against the applicable brand policy.

## Release evidence

- [ ] Automated tests pass on the exact release commit.
- [ ] Known untested areas and limitations are disclosed.
- [ ] A source/license inventory or SBOM is attached when appropriate.
- [ ] Release notes include the source commit and changes.
- [ ] The person approving the release is recorded.

A checked box records a review step; it is not a legal guarantee that every right has been conclusively cleared.
