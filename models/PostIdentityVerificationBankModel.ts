// tslint:disable
/**
 * Cybrid Bank API
 * # Cybrid API documentation  Welcome to Cybrid, an all-in-one crypto platform that enables you to easily **build** and **launch** white-label crypto products or services.  In these documents, you\'ll find details on how our REST API operates and generally how our platform functions.  If you\'re looking for our UI SDK Widgets for Web or Mobile (iOS/Android), generated API clients, or demo applications, head over to our [Github repo](https://github.com/Cybrid-app).  💡 We recommend bookmarking the [Cybrid LinkTree](https://linktr.ee/cybridtechnologies) which contains many helpful links to platform resources.  ## Getting Started  This is Cybrid\'s public interactive API documentation, which allows you to fully test our APIs. If you\'d like to use a different tool to exercise our APIs, you can download the [Open API 3.0 yaml](https://docs.cybrid.xyz/reference) for import.  If you\'re new to our APIs and the Cybrid Platform, follow the below guides to get set up and familiar with the platform:  1. [Introduction](https://docs.cybrid.xyz/docs/introduction) 2. [Platform Overview](https://docs.cybrid.xyz/docs/platform-overview) 3. [Testing with Hosted Web Demo App](https://docs.cybrid.xyz/docs/hosted-demo-app)  In [Getting Started in the Cybrid Sandbox](https://docs.cybrid.xyz/docs/cybrid-sandbox), we walk you through how to use the [Cybrid Sandbox](https://id.sandbox.cybrid.app/) to create a test bank and generate API keys. In [Getting Ready for Trading](https://docs.cybrid.xyz/docs/trade-process), we walk through creating customers, customer identities, accounts, as well as executing quotes and trades.  ## Working with the Cybrid Platform  There are two primary ways you can interact with the Cybrid platform:  1. Directly via our RESTful API (this documentation) 2. Using our API clients available in a variety of languages ([Python](https://github.com/Cybrid-app/cybrid-api-bank-python), [Ruby](https://github.com/Cybrid-app/cybrid-api-bank-ruby) or [Typescript](https://github.com/Cybrid-app/cybrid-api-bank-typescript))  Our complete set of APIs allows you to manage resources across three distinct areas: your `Organization`, your `Banks` and your `Identities`. For most of your testing and interaction you\'ll be using the `Bank` API, which is where the majority of APIs reside.  *The complete set of APIs can be found on the following pages:*  | API                                                              | Description                                                 | |------------------------------------------------------------------|-------------------------------------------------------------| | [Organization API](https://docs.cybrid.xyz/reference)   | APIs to manage organizations                                | | [Bank API](https://docs.cybrid.xyz/reference)                   | APIs to manage banks (and all downstream customer activity) | | [Identities API](https://docs.cybrid.xyz/reference)                       | APIs to manage organization and bank identities             |  For questions please contact [Support](mailto:support@cybrid.xyz) at any time for assistance, or contact the [Product Team](mailto:product@cybrid.xyz) for product suggestions.  ## Authenticating with the API  The Cybrid Platform uses OAuth 2.0 Bearer Tokens to authenticate requests to the platform. Credentials to create `Organization` and `Bank` tokens can be generated via the [Cybrid Sandbox](https://id.production.cybrid.app). Access tokens can be generated for a `Customer` as well via the [Cybrid IdP](https://id.production.cybrid.app) as well.  An `Organization` access token applies broadly to the whole Organization and all of its `Banks`, whereas, a `Bank` access token is specific to an individual Bank. `Customer` tokens, similarly, are scoped to a specific customer in a bank.  Both `Organization` and `Bank` tokens can be created using the OAuth Client Credential Grant flow. Each Organization and Bank has its own unique `Client ID` and `Secret` that allows for machine-to-machine authentication.  A `Bank` can then generate `Customer` access tokens via API using our [Identities API](https://docs.cybrid.xyz/reference).  <font color=\"orange\">**⚠️ Never share your Client ID or Secret publicly or in your source code repository.**</font>  Your `Client ID` and `Secret` can be exchanged for a time-limited `Bearer Token` by interacting with the Cybrid Identity Provider or through interacting with the **Authorize** button in this document.  The following curl command can be used to quickly generate a `Bearer Token` for use in testing the API or demo applications.  ``` # Example request when using Bank credentials curl -X POST https://id.production.cybrid.app/oauth/token -d \'{     \"grant_type\": \"client_credentials\",     \"client_id\": \"<Your Client ID>\",     \"client_secret\": \"<Your Secret>\",     \"scope\": \"banks:read banks:write bank_applications:read accounts:read accounts:write accounts:execute counterparties:read counterparties:pii:read counterparties:write counterparties:execute customers:read customers:pii:read customers:write customers:execute prices:read quotes:execute quotes:read trades:execute trades:read transactions:read transfers:execute transfers:read transfers:write external_bank_accounts:read external_bank_accounts:pii:read transfers:pii:read external_bank_accounts:write external_bank_accounts:execute external_wallets:read external_wallets:write external_wallets:execute workflows:read workflows:execute deposit_addresses:read deposit_addresses:write deposit_addresses:execute deposit_bank_accounts:read deposit_bank_accounts:write deposit_bank_accounts:execute invoices:read invoices:write invoices:execute identity_verifications:read identity_verifications:pii:read identity_verifications:write identity_verifications:execute persona_sessions:execute sardine_sessions:execute invitations:read invitations:execute authorizations:read authorizations:execute external_wallet_groups:read external_wallet_groups:execute external_wallet_members:read external_wallet_members:execute external_wallet_authorizations:read external_wallet_authenticators:read external_wallet_authenticators:execute plans:execute plans:read executions:execute executions:read files:read files:pii:read files:execute\"   }\' -H \"Content-Type: application/json\"  # When using Organization credentials set `scope` to \'organizations:read organizations:write organization_applications:read banks:read banks:write banks:execute bank_applications:read users:read counterparties:read counterparties:pii:read customers:read customers:pii:read accounts:read accounts:write prices:read quotes:execute quotes:read trades:execute trades:read transactions:read transfers:read transfers:write transfers:execute external_bank_accounts:read external_bank_accounts:pii:read transfers:pii:read external_bank_accounts:write external_wallets:read external_wallets:write workflows:read deposit_addresses:read deposit_addresses:write deposit_bank_accounts:read deposit_bank_accounts:write deposit_bank_accounts:execute invoices:read subscription_events:read subscription_events:execute identity_verifications:read identity_verifications:pii:read identity_verifications:execute persona_sessions:execute sardine_sessions:execute plans:execute plans:read executions:execute executions:read files:read files:pii:read files:execute\' ``` <font color=\"orange\">**⚠️ Note: The above curl will create a bearer token with full scope access. Delete scopes if you\'d like to restrict access.**</font>  ## Authentication Scopes  The Cybrid platform supports the use of scopes to control the level of access a token is limited to. Scopes do not grant access to resources; instead, they provide limits, in support of the least privilege principal.  The following scopes are available on the platform and can be requested when generating either an Organization, Bank or Customer token. Generally speaking, the _Read_ scope is required to read and list resources, the _Write_ scope is required to update a resource and the _Execute_ scope is required to create a resource.  An API key created with a subset of scopes can only be used to request tokens for scopes it holds. Requesting a scope the key does not hold returns `invalid_scope`, and a customer token request for a scope the bank API key does not hold is rejected as an invalid parameter.  | Resource              | Read scope (Token Type)                                    | Write scope (Token Type)                      | Execute scope (Token Type)                       | |-----------------------|------------------------------------------------------------|-----------------------------------------------|--------------------------------------------------| | Account               | accounts:read (Organization, Bank, Customer)               |                                               | accounts:execute (Bank, Customer)                | | Bank                  | banks:read (Organization, Bank)                            | banks:write (Organization, Bank)              | banks:execute (Organization)                     | | Bank Application      | bank_applications:read (Organization, Bank)                |                                               |                                                  | | Customer              | customers:read (Organization, Bank, Customer)              | customers:write (Bank, Customer)              | customers:execute (Bank)                         | | Counterparty          | counterparties:read (Organization, Bank, Customer)         | counterparties:write (Bank, Customer)         | counterparties:execute (Bank)                    | | Deposit Address       | deposit_addresses:read (Organization, Bank, Customer)      | deposit_addresses:write (Bank, Customer)      | deposit_addresses:execute (Bank, Customer)       | | External Bank Account | external_bank_accounts:read (Organization, Bank, Customer) | external_bank_accounts:write (Bank, Customer) | external_bank_accounts:execute (Bank, Customer)  | | External Wallet       | external_wallet:read (Organization, Bank, Customer)        |                                               | external_wallet:execute (Bank, Customer)         | | Organization Application | organization_applications:read (Organization)              |                                               |                                                  | | Organization          | organizations:read (Organization)                          | organizations:write (Organization)            |                                                  | | User                  | users:read (Organization)                                  |                                               |                                                  | | Price                 | prices:read (Bank, Customer)                               |                                               |                                                  | | Quote                 | quotes:read (Organization, Bank, Customer)                 |                                               | quotes:execute (Organization, Bank, Customer)    | | Trade                 | trades:read (Organization, Bank, Customer)                 |                                               | trades:execute (Organization, Bank, Customer)    | | Transfer              | transfers:read (Organization, Bank, Customer)              |                                               | transfers:execute (Organization, Bank, Customer) | | Workflow              | workflows:read (Organization, Bank, Customer)              |                                               | workflows:execute (Bank, Customer)               | | Invoice               | invoices:read (Organization, Bank, Customer)               | invoices:write (Bank, Customer)               | invoices:execute (Bank, Customer)                |  API keys and organization users are created, updated and deleted only in the Partner Portal, and subscriptions are managed there exclusively. Tokens issued for an organization API key can list and get organization applications, bank applications and users, and tokens issued for a bank API key can list and get bank applications; neither can create, update or delete them, and neither can reach subscriptions at all. Requesting the `organization_applications:write`, `organization_applications:execute`, `bank_applications:write`, `bank_applications:execute`, `users:write`, `users:execute`, `subscriptions:read`, `subscriptions:write` or `subscriptions:execute` scopes alongside other scopes is tolerated: they are dropped and the token is issued with the rest.  ## Available Endpoints  The available APIs for the [Identity](https://docs.cybrid.xyz/reference), [Organization](https://docs.cybrid.xyz/reference) and [Bank](https://docs.cybrid.xyz/reference) API services are listed below:  | API Service  | Model                | API Endpoint Path              | Description                                                                                       | |--------------|----------------------|--------------------------------|---------------------------------------------------------------------------------------------------| | Identity     | Bank                 | /api/bank_applications         | Get and list bank API keys                                                                        | | Identity     | CustomerToken        | /api/customer_tokens           | Create customer JWT access tokens                                                                 | | Identity     | Organization         | /api/organization_applications | Get and list organization API keys                                                                | | Identity     | Organization         | /api/users                     | Get and list organization users                                                                   | | Organization | Organization         | /api/organizations             | APIs to retrieve and update organization name                                                     | | Bank         | Account              | /api/accounts                  | Create and list accounts, which hold a specific asset for a customers                             | | Bank         | Asset                | /api/assets                    | Get a list of assets supported by the platform (ex: BTC, ETH)                                     | | Bank         | Bank                 | /api/banks                     | Create, update and list banks, the parent to customers, accounts, etc                             | | Bank         | Customer             | /api/customers                 | Create and list customers                                                                         | | Bank         | Counterparty         | /api/counterparties            | Create and list counterparties                                                                    | | Bank         | DepositAddress       | /api/deposit_addresses         | Create, get and list deposit addresses                                                            | | Bank         | ExternalBankAccount  | /api/external_bank_accounts    | Create, get and list external bank accounts, which connect customer bank accounts to the platform | | Bank         | ExternalWallet       | /api/external_wallets          | Create, get, list and delete external wallets, which connect customer wallets to the platform     | | Bank         | IdentityVerification | /api/identity_verifications    | Create and list identity verifications, which are performed on customers for KYC                  | | Bank         | Invoice              | /api/invoices                  | Get and list invoices                                                                             | | Bank         | PaymentInstruction   | /api/payment_instructions      | Get and list payment instructions for invoices                                                    | | Bank         | Price                | /api/prices                    | Get the current prices for assets on the platform                                                 | | Bank         | Quote                | /api/quotes                    | Create and list quotes, which are required to execute trades                                      | | Bank         | Symbol               | /api/symbols                   | Get a list of symbols supported for trade (ex: BTC-USD)                                           | | Bank         | Trade                | /api/trades                    | Create and list trades, which buy or sell cryptocurrency                                          | | Bank         | Transfer             | /api/transfers                 | Create, get and list transfers (e.g., funding, book)                                              | | Bank         | Workflow             | /api/workflows                 | Create, get and list workflows                                                                    |  ## Understanding Object Models & Endpoints  **Organizations**  An `Organization` is meant to represent the organization partnering with Cybrid to use our platform.  An `Organization` typically does not directly interact with `customers`. Instead, an Organization has one or more `banks`, which encompass the financial service offerings of the platform.  **Banks**  A `Bank` is owned by an `Organization` and can be thought of as an environment or container for `customers` and product offerings. Banks are created in either `Sandbox` or `Production` mode, where `Sandbox` is the environment that you would test, prototype and build in prior to moving to `Production`.  An `Organization` can have multiple `banks`, in either `Sandbox` or `Production` environments. A `Sandbox Bank` will be backed by stubbed data and process flows. For instance, funding source transfer processes as well as trades will be simulated rather than performed, however asset prices are representative of real-world values. You have an unlimited amount of simulated fiat currency for testing purposes.  **Customers**  `Customers` represent your banking users on the platform. At present, we offer support for `Individuals` as Customers.  `Customers` must be verified (i.e., KYC\'d) in our system before they can play any part on the platform, which means they must have an associated and a passing `Identity Verification`. See the Identity Verifications section for more details on how a customer can be verified.  `Customers` must also have an `Account` to be able to transact, in the desired asset class. See the Accounts APIs for more details on setting up accounts for the customer. 
 *
 * The version of the OpenAPI document: v0.129.1925
 * Contact: support@cybrid.app
 *
 * NOTE: This class is auto generated by OpenAPI Generator (https://openapi-generator.tech).
 * https://openapi-generator.tech
 * Do not edit the class manually.
 */

import type {
    PostIdentificationNumberBankModel,
    PostIdentityVerificationAddressBankModel,
    PostIdentityVerificationAliasesInnerBankModel,
    PostIdentityVerificationNameBankModel,
    PostIdentityVerificationRegisteredAddressBankModel,
    PostUltimateBeneficialOwnerBankModel,
} from './';

/**
 * Request body for identity verification creation.
 * @export
 * @interface PostIdentityVerificationBankModel
 */
export interface PostIdentityVerificationBankModel {
    /**
     * The type of identity verification.
     * @type {string}
     * @memberof PostIdentityVerificationBankModel
     */
    type: PostIdentityVerificationBankModelTypeEnum;
    /**
     * The customer\'s identifier. Required when type is kyc and method is attested_business_registration, type is kyc and method is attested_id_and_selfie, type is kyc and method is attested_business_associate, type is kyc and method is attested_id_and_database, or type is kyc and method is attested_database.
     * @type {string}
     * @memberof PostIdentityVerificationBankModel
     */
    customer_guid?: string | null;
    /**
     * The optional expected behaviour to simulate.
     * @type {Array<string>}
     * @memberof PostIdentityVerificationBankModel
     */
    expected_behaviours?: Array<PostIdentityVerificationBankModelExpectedBehavioursEnum>;
    /**
     * Your own identifier for the record, set once; must match the regex `^[A-Za-z0-9_:.-]+$`. Use a value no one can guess (a random UUID, or a UUIDv5 or HMAC from a secret namespace), never a sequence. Send an `Idempotency-Key` with it. After a `409`, fetch the record by `external_id` and check it matches your request before treating the create as done.
     * @type {string}
     * @memberof PostIdentityVerificationBankModel
     */
    external_id?: string | null;
    /**
     * The identity verification method. Required when type is counterparty, type is kyc, or type is bank_account.
     * @type {string}
     * @memberof PostIdentityVerificationBankModel
     */
    method?: PostIdentityVerificationBankModelMethodEnum;
    /**
     * The counterparty\'s identifier. Required when type is counterparty.
     * @type {string}
     * @memberof PostIdentityVerificationBankModel
     */
    counterparty_guid?: string | null;
    /**
     * The ISO 3166 country 2-Alpha country the customer is being verified in. If not present, will default to the Bank\'s configured country code. Optional when type is kyc and method is id_and_selfie, type is kyc and method is tax_id_and_selfie, type is kyc and method is business_registration, or type is kyc and method is database.
     * @type {string}
     * @memberof PostIdentityVerificationBankModel
     */
    country_code?: string | null;
    /**
     * Whether the collection of the tax id is required during identity verification. This will default to SSN in USA and SIN in Canada. It\'s not used elsewhere. Optional when type is kyc and method is id_and_selfie.
     * @type {boolean}
     * @memberof PostIdentityVerificationBankModel
     */
    require_tax_id?: boolean | null;
    /**
     * @type {PostIdentityVerificationNameBankModel}
     * @memberof PostIdentityVerificationBankModel
     */
    name?: PostIdentityVerificationNameBankModel | null;
    /**
     * @type {PostIdentityVerificationAddressBankModel}
     * @memberof PostIdentityVerificationBankModel
     */
    address?: PostIdentityVerificationAddressBankModel | null;
    /**
     * The customer\'s date of birth. Required when type is kyc and method is attested, type is kyc and method is attested_id_and_selfie, type is kyc and method is attested_business_associate, type is kyc and method is attested_id_and_database, or type is kyc and method is attested_database.
     * @type {string}
     * @memberof PostIdentityVerificationBankModel
     */
    date_of_birth?: string | null;
    /**
     * The customer\'s identification numbers. Required when type is kyc and method is attested, type is kyc and method is attested_business_registration, type is kyc and method is attested_business_associate, type is kyc and method is attested_id_and_database, or type is kyc and method is attested_database. Optional when type is kyc and method is attested_id_and_selfie.
     * @type {Array<PostIdentificationNumberBankModel>}
     * @memberof PostIdentityVerificationBankModel
     */
    identification_numbers?: Array<PostIdentificationNumberBankModel> | null;
    /**
     * The aliases of the customer. Optional when type is kyc and method is attested_business_registration or type is kyc and method is watchlists.
     * @type {Array<PostIdentityVerificationAliasesInnerBankModel>}
     * @memberof PostIdentityVerificationBankModel
     */
    aliases?: Array<PostIdentityVerificationAliasesInnerBankModel> | null;
    /**
     * The customer\'s phone number. Required when type is kyc and method is attested_business_registration, type is kyc and method is attested_id_and_selfie, type is kyc and method is attested_business_associate, type is kyc and method is attested_id_and_database, or type is kyc and method is attested_database. Optional when type is bank_account and method is attested_ownership.
     * @type {string}
     * @memberof PostIdentityVerificationBankModel
     */
    phone_number?: string | null;
    /**
     * The customer\'s email address. Required when type is kyc and method is attested_business_registration, type is kyc and method is attested_id_and_selfie, type is kyc and method is attested_business_associate, type is kyc and method is attested_id_and_database, or type is kyc and method is attested_database. Optional when type is bank_account and method is attested_ownership.
     * @type {string}
     * @memberof PostIdentityVerificationBankModel
     */
    email_address?: string | null;
    /**
     * The customer\'s website. Required for attested business registration V2, optional for V3. Optional when type is kyc and method is attested_business_registration.
     * @type {string}
     * @memberof PostIdentityVerificationBankModel
     */
    website?: string | null;
    /**
     * The customer\'s nature of business. Required when type is kyc and method is attested_business_registration.
     * @type {string}
     * @memberof PostIdentityVerificationBankModel
     */
    nature_of_business?: string | null;
    /**
     * The customer guids of the directors of the business Required when type is kyc and method is attested_business_registration.
     * @type {Array<string>}
     * @memberof PostIdentityVerificationBankModel
     */
    director_customer_guids?: Array<string> | null;
    /**
     * The ultimate beneficial owners of the business with 25% or more ownership. Required for attested business registration V2, optional for V3. Optional when type is kyc and method is attested_business_registration.
     * @type {Array<PostUltimateBeneficialOwnerBankModel>}
     * @memberof PostIdentityVerificationBankModel
     */
    ultimate_beneficial_owners?: Array<PostUltimateBeneficialOwnerBankModel> | null;
    /**
     * File guids supporting the verification Required when type is kyc and method is attested_business_registration, type is kyc and method is attested_business_associate, or type is kyc and method is attested_id_and_database. Optional when type is kyc and method is attested_id_and_selfie.
     * @type {Array<string>}
     * @memberof PostIdentityVerificationBankModel
     */
    supporting_file_guids?: Array<string> | null;
    /**
     * @type {PostIdentityVerificationRegisteredAddressBankModel}
     * @memberof PostIdentityVerificationBankModel
     */
    registered_address?: PostIdentityVerificationRegisteredAddressBankModel | null;
    /**
     * The industry the business operates in. Required for attested business registration V3. Optional when type is kyc and method is attested_business_registration.
     * @type {string}
     * @memberof PostIdentityVerificationBankModel
     */
    business_industry?: PostIdentityVerificationBankModelBusinessIndustryEnum;
    /**
     * The source of business funds. Required for attested business registration V3. e.g. \'Funds from individual customers\', \'Funds from business customers\', \'Funds from both individual and business customers\', etc. Optional when type is kyc and method is attested_business_registration.
     * @type {string}
     * @memberof PostIdentityVerificationBankModel
     */
    business_funds_source?: string | null;
    /**
     * The destination of business funds. Required for attested business registration V3. e.g. \'To your business account (bank or wallet)\', \'To vendors or suppliers\', \'To employees or contractors\', \'To sellers or merchants\', \'Bulk payments or payouts\', etc. Optional when type is kyc and method is attested_business_registration.
     * @type {string}
     * @memberof PostIdentityVerificationBankModel
     */
    business_funds_destination?: string | null;
    /**
     * The type of business. Defaults to \'entity\' for V3. Optional when type is kyc and method is attested_business_registration.
     * @type {string}
     * @memberof PostIdentityVerificationBankModel
     */
    business_type?: PostIdentityVerificationBankModelBusinessTypeEnum;
    /**
     * The date the business was incorporated. Required for attested business registration V3. Optional when type is kyc and method is attested_business_registration.
     * @type {string}
     * @memberof PostIdentityVerificationBankModel
     */
    business_incorporation_date?: string | null;
    /**
     * The customer\'s occupation. Required when type is kyc and method is attested_business_associate. Optional when type is kyc and method is attested_id_and_selfie.
     * @type {string}
     * @memberof PostIdentityVerificationBankModel
     */
    occupation?: string | null;
    /**
     * The customer\'s citizenship country code. Required when type is kyc and method is attested_business_associate. Optional when type is kyc and method is attested_id_and_selfie, type is kyc and method is attested_id_and_database, or type is kyc and method is attested_database.
     * @type {string}
     * @memberof PostIdentityVerificationBankModel
     */
    citizenship?: string | null;
    /**
     * The customer\'s source of funds. Optional when type is kyc and method is attested_id_and_selfie or type is kyc and method is attested_id_and_database.
     * @type {string}
     * @memberof PostIdentityVerificationBankModel
     */
    source_of_funds?: PostIdentityVerificationBankModelSourceOfFundsEnum;
    /**
     * Whether biometrics have been verified Required when type is kyc and method is attested_business_associate or type is kyc and method is attested_id_and_database.
     * @type {boolean}
     * @memberof PostIdentityVerificationBankModel
     */
    biometrics_verified?: boolean | null;
    /**
     * The external bank account\'s identifier. Required when type is bank_account.
     * @type {string}
     * @memberof PostIdentityVerificationBankModel
     */
    external_bank_account_guid?: string | null;
}

/**
 * @export
 * @enum {string}
 */
export enum PostIdentityVerificationBankModelTypeEnum {
    Kyc = 'kyc',
    BankAccount = 'bank_account',
    Counterparty = 'counterparty'
}
/**
 * @export
 * @enum {string}
 */
export enum PostIdentityVerificationBankModelExpectedBehavioursEnum {
    PassedImmediately = 'passed_immediately',
    FailedImmediately = 'failed_immediately',
    TaxIdNotChecked = 'tax_id_not_checked'
}
/**
 * @export
 * @enum {string}
 */
export enum PostIdentityVerificationBankModelMethodEnum {
    Watchlists = 'watchlists',
    Attested = 'attested',
    DocumentSubmission = 'document_submission',
    EnhancedDueDiligence = 'enhanced_due_diligence',
    IdAndSelfie = 'id_and_selfie',
    TaxIdAndSelfie = 'tax_id_and_selfie',
    BusinessRegistration = 'business_registration',
    AttestedIdAndSelfie = 'attested_id_and_selfie',
    AttestedBusinessRegistration = 'attested_business_registration',
    AttestedBusinessAssociate = 'attested_business_associate',
    AttestedIdAndDatabase = 'attested_id_and_database',
    AttestedDatabase = 'attested_database',
    Database = 'database',
    TaxCertification = 'tax_certification',
    AttestedOwnership = 'attested_ownership',
    AccountOwnership = 'account_ownership'
}
/**
 * @export
 * @enum {string}
 */
export enum PostIdentityVerificationBankModelBusinessIndustryEnum {
    CryptoDigitalAssetsBlockchain = 'crypto_digital_assets_blockchain',
    Education = 'education',
    Gaming = 'gaming',
    HealthcareHospitality = 'healthcare_hospitality',
    LendingInvestments = 'lending_investments',
    LogisticsManufacturingTransportation = 'logistics_manufacturing_transportation',
    MoneyServicesPaymentsRemittance = 'money_services_payments_remittance',
    ConsultingLegalAccounting = 'consulting_legal_accounting',
    RealEstatePropertyManagement = 'real_estate_property_management',
    RetailEcommerce = 'retail_ecommerce',
    SocialMediaContentCreatorInfluencer = 'social_media_content_creator_influencer',
    TechnologySoftwareSaas = 'technology_software_saas',
    WholesaleDistribution = 'wholesale_distribution',
    Other = 'other'
}
/**
 * @export
 * @enum {string}
 */
export enum PostIdentityVerificationBankModelBusinessTypeEnum {
    Entity = 'entity',
    SoleProprietor = 'sole_proprietor'
}
/**
 * @export
 * @enum {string}
 */
export enum PostIdentityVerificationBankModelSourceOfFundsEnum {
    SalaryWages = 'salary_wages',
    Savings = 'savings',
    InvestmentEarnings = 'investment_earnings',
    PensionRetirementFunds = 'pension_retirement_funds',
    GovernmentBenefits = 'government_benefits',
    InheritanceTrustFund = 'inheritance_trust_fund',
    LoanProceeds = 'loan_proceeds',
    SaleOfProperty = 'sale_of_property',
    BusinessProfits = 'business_profits',
    SpousalIncome = 'spousal_income'
}

