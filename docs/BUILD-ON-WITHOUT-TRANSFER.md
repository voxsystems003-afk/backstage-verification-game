# Build on the work without taking ownership of it

**Purpose:** establish a developer-friendly reuse model that preserves the project's ability to earn revenue later, protects the identity and genuinely private parts of the product, and gives contributors clear rights before they submit work.

This is a project-design document, not a legal opinion. The examples below are public project practices; they are not interchangeable license templates.

## The governing distinction

**Permission to build on a published interface is not a transfer of ownership of the original project.**

A developer should be able to implement a compatible client, plugin, adapter, integration, or independent service using the public contracts and examples. That permission does not, by itself, grant ownership of the project's original source, private implementation, customer data, credentials, product identity, or marks.

The distinction has to be made in several separate places:

| Layer | What controls it | What it does not do |
|---|---|---|
| Published source code and examples | Copyright license attached to the files | Does not transfer the author's copyright |
| Interfaces, schemas, and specifications | Their stated license and versioned contract | Does not require an independent implementation to copy private internals |
| Contributions | The inbound contribution terms accepted by the project | A routine PR does not automatically assign copyright |
| Names, logos, and product identity | Trademark rights and a separate brand-use policy | A software license does not automatically grant trademark rights |
| Hosted operation and paid services | Separate service terms, pricing, support commitments, and security controls | Does not cancel permissions already granted by an open-source license |
| Private implementation, secrets, and customer information | Access controls, data governance, and confidentiality obligations | Cannot be protected merely by writing "proprietary" in a public README |

The project should make each boundary explicit rather than relying on the vague phrase "build from, not theft of."

## Three established examples

### 1. OpenAPI Initiative — make the contract open and implementation-independent

The OpenAPI Specification is a language-independent description of HTTP APIs. Its official specification explains that developers and tools can understand and interact with an API without access to the service's source code. The description can drive documentation, client/server code generation, and testing. The current specification identifies Apache License 2.0 as its license.

The OpenAPI Initiative's governance separates technical work from trademark and business governance. Its published IP policy says new specification/code contributions arrive under Apache-2.0 with a Developer Certificate of Origin sign-off, and outbound specification/code is also Apache-2.0. The governance document also says the specification should be free for commercial and non-commercial use under non-discriminatory principles.

**What this demonstrates:** publish a stable, usable contract; allow independent commercial implementations; define contribution provenance; and manage project marks and certification separately from the technical specification.

**What to borrow:** versioned schemas, documented extension points, clear compatibility language, a contribution-origin check, and a separate brand/certification policy.

**What not to assume:** an API description alone does not grant access to a hosted service, its credentials, private data, or private implementation.

Sources:
- [OpenAPI Specification](https://spec.openapis.org/oas/latest.html)
- [OpenAPI Initiative governance and IP policy](https://www.openapis.org/participatehow-to-contribute/governance/)

### 2. Kubernetes — publish extension contracts and test compatibility

Kubernetes documents named extension points instead of requiring every vendor to modify its core. Its Container Runtime Interface (CRI), for example, is a plugin interface that lets kubelet use different container runtimes without recompiling Kubernetes components. Kubernetes also documents extension mechanisms for storage, networking, devices, and API behavior.

The Cloud Native Computing Foundation's Certified Kubernetes Conformance Program checks whether vendor offerings support the required APIs. CNCF describes the purpose as interoperability between installations and reports more than 90 certified offerings on its program page. The certification marks are governed separately: CNCF brand guidance says its marks and logos may not be used in ways that imply sponsorship or endorsement, and certified marks are for products that meet the program requirements.

**What this demonstrates:** independent vendors can build compatible implementations around public contracts; conformance tests help users compare them; certification and logos are controlled separately from permission to implement the interfaces.

**What to borrow:** extension contracts, conformance tests, version compatibility rules, and a clear difference between "compatible with" and "officially endorsed by."

Sources:
- [Kubernetes extension points](https://kubernetes.io/docs/concepts/extend-kubernetes/)
- [Container Runtime Interface](https://kubernetes.io/docs/concepts/containers/cri/)
- [Certified Kubernetes Software Conformance](https://www.cncf.io/training/certification/software-conformance/)
- [CNCF brand guidelines](https://www.cncf.io/brand-guidelines/)
- [Kubernetes repository license](https://github.com/kubernetes/kubernetes)

### 3. WordPress — open software can coexist with a paid hosted service

WordPress.org describes WordPress software as GPLv2-or-later. Its project licensing guidance states that contributors retain copyright in their code while contributions are released under GPLv2-or-later, and that the WordPress project treats plugins and themes as derivative works subject to GPL terms.

WordPress.org separately describes WordPress.com as a for-profit hosted service operated by Automattic and running the open-source WordPress software. Its hosting documentation explains that the paid managed-hosting offering adds operational services such as backups, security, performance, updates, and support. The WordPress Foundation also publishes trademark guidance separately from the software license.

**What this demonstrates:** permission to use and modify the software can coexist with paid hosting and operational services. The project license, contributor copyright, hosted-service offering, and product-name rules are distinct controls.

**What to borrow:** sell ongoing operation, convenience, reliability, support, or managed integrations rather than pretending an existing open-source grant can be withdrawn; document contributor rights; separate brand rules from code permissions.

**What not to assume:** WordPress's GPL interpretation and trademark arrangements are specific to that project. They are not automatically the rules for this repository.

Sources:
- [WordPress software license](https://wordpress.org/about/license/)
- [WordPress contributor licensing handbook](https://make.wordpress.org/handbook/licensing/)
- [WordPress.org versus WordPress.com](https://wordpress.org/documentation/article/difference-between-wordpress-org-and-wordpress-com/)
- [WordPress Foundation trademark FAQ](https://wordpressfoundation.org/news/2021/answering-faqs-about-wordpress-trademarks-and-their-usage/)

## Recommended model for this repository

The repository currently has a root MIT License. That is a permissive license. The project must respect the rights it has already granted to recipients of published files under that license. It must not describe MIT-covered material as "all rights reserved," add a no-commercial-use restriction to it, or imply that a later policy can revoke permissions already granted.

Use the following boundary:

### A. Public build surface

Keep the following intentionally easy to discover and reuse, with a clear license notice:

- Interface definitions and versioned JSON schemas.
- Stage-blocking and scene-state contracts.
- Example payloads, test fixtures, SDK/client examples, and integration guides.
- Public extension points and conformance tests.
- Documentation that explains how to build compatible tools.

For files already covered by the repository's MIT license, preserve that grant. For future material with a different intended license, put the license and scope in the relevant directory and in a repository license matrix before publication. Do not create ambiguous mixed licensing by implication.

### B. Private product assets

Do not publish material that is intended to remain private, including:

- Unreleased proprietary implementation that is not needed to use the public contract.
- Signing keys, API secrets, production credentials, private endpoints, and deployment-only configuration.
- Customer records, private logs, confidential datasets, and personal information.
- Third-party material that the project does not have permission to redistribute.

Keep these in private repositories or controlled services. A public interface should be sufficient for a third party to build a compatible integration without receiving private source or credentials.

### C. Revenue boundary

Potential commercial offerings can be built around services that are genuinely provided and operated, such as:

- Hosted or managed execution.
- Enterprise deployment, integration, and migration.
- Reliability, monitoring, audit, and compliance features.
- Support, maintenance, training, and service-level commitments.
- Optional certification or conformance testing, with clear criteria and separate mark-use rules.

These are business options, not current product promises. Pricing, service terms, availability, and support commitments must be documented separately before they are sold.

### D. Identity and endorsement

The root MIT license does not itself grant a right to use project names or logos as if a third party were the official project, nor does it establish that every project name is a registered trademark. Before broad developer onboarding, record the actual owner and status of each mark, publish a short brand-use policy, and permit accurate factual statements such as "compatible with [project]" without implying sponsorship.

## Contributor rights: the critical future-profitability decision

The current repository has a root MIT license and no separate Contributor License Agreement (CLA) or documented copyright-assignment process. The safe current position is:

1. Contributors retain copyright in their contributions.
2. By submitting material for inclusion, a contributor must have the right to make it available under the repository's MIT terms.
3. Accepted contributions are distributed under the repository's MIT license unless a separate, file-specific license is explicitly approved and recorded.
4. The project does not obtain exclusive ownership or a general right to relicense a contributor's work under different terms merely because the contribution is merged.

This is a simple inbound/outbound model. It is friction-light and consistent with a permissive public repository, but it does **not** create exclusive dual-licensing rights.

If the business later decides it needs to offer some contributed code under a separate commercial license, do not assume a Developer Certificate of Origin or pull-request checkbox is sufficient. Before accepting contributions for that model, obtain a properly drafted CLA or assignment from each relevant rights holder that expressly grants the rights required for that business model. Existing MIT grants remain in place; obtaining additional rights later requires consent from the relevant rights holders or a separate lawful basis.

Do not introduce a CLA casually. It changes the contributor bargain and should be reviewed before it is enabled.

## Operational rule

**Make the interface open, the implementation boundary explicit, the contribution rights traceable, and the paid service independently valuable.**

A developer should not need private source, secret credentials, or special permission to build an independent implementation that follows the published contract. The project should retain the ability to operate and sell its own hosted services, support, and private components without misrepresenting the permissions already granted to open-source recipients.
