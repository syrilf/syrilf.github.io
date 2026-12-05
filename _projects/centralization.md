---
title: "One Capability. One Source of Truth."
description: "A modular documentation strategy that aligned shared eventing content with product ownership across seven SAP Cloud ALM applications."
permalink: "/centralization.html"
homepage_order: 2
categories: ["strategy", "writing"]
tags: ["Content Strategy","Information Architecture","Product Communication","Content Governance","Modular Documentation","Single-Sourcing","Stakeholder Management","Change Management","DITA XML","IXIASOFT CCMS"]
project_details:
  card_title: "Events Centralization"
  eyebrow: "Case study / SAP Cloud ALM / Content architecture"
  intro: "Aligning content architecture with product architecture to improve maintainability, discoverability and product understanding."
  meta_description: "A modular documentation strategy that aligned shared eventing content with product ownership across seven SAP Cloud ALM applications."
  artwork:
    background: "#263d38"
    foreground: "#eef0e5"
    label: "SF / Selected work / 02"
    headline: "One source.\nMany uses."
    caption: "Content strategy · Information architecture ↗"
    project_caption: "Content strategy · Information architecture"
  facts:
    - label: "Organization / Product"
      value: "SAP / SAP Cloud ALM"
    - label: "Year / Duration"
      value: "2026 / Approximately 4 months"
    - label: "My role"
      value: "Initiative Lead & User Assistance Developer"
    - label: "Tools"
      value: "IXIASOFT DITA CCMS"
  next_project: "/aruba-cli.html"
modules:
  - type: heading
    text: "Project scope"
    level: "h2"
  - type: metrics
    items:
      - label: "Applications in scope"
        value: "7"
      - label: "Technical writers"
        value: "5"
      - label: "Proof-of-concept applications"
        value: "2"
      - label: "Central Events chapter"
        value: "1"
  - type: heading
    text: "Project overview"
    level: "h2"
  - type: rich_text
    content: |
      Eventing is an important capability supporting problem resolution in SAP Cloud ALM. Despite being powered by a shared application, its documentation was distributed across seven applications and independently maintained by five technical writers.

      I initiated and led a content centralization effort that aligned the documentation architecture with the product’s functional architecture, established clearer content ownership and created a comprehensive knowledge resource for customers. The initiative also addressed a broader product communication challenge: improving the visibility of Intelligent Event Processing (IEP) and its distinct capabilities.
  - type: heading
    text: "A centralized product with decentralized documentation"
    level: "h2"
  - type: rich_text
    content: |
      Intelligent Event Processing serves as the underlying engine for eventing across multiple SAP Cloud ALM applications. Through reusable UI components, individual applications expose eventing functionality within their respective contexts. However, this architectural principle was not reflected in the documentation.

      **Inconsistent communication:** Shared functionality was explained differently across applications.

      **Redundant maintenance:** Updates to shared event actions required effort from multiple technical writers.

      **Fragmented knowledge:** Information about changes and enhancements did not consistently reach all responsible writers.

      **Limited discoverability:** Customers lacked a dedicated entry point to understand eventing holistically and discover IEP’s additional capabilities.
  - type: heading
    text: "Why content reuse was not enough"
    level: "h2"
  - type: rich_text
    content: |
      As an interim solution, we introduced reusable content chunks to reduce duplication. While this addressed some immediate maintenance concerns, multiple chunks were often required to communicate a single concept, and updates to related chunks could become disconnected. The documentation remained fragmented despite the reuse of individual content elements.

      Instead of focusing on which pieces of content could be reused, I examined how the capability itself was structured and how that structure could inform the documentation architecture.

      **The problem required an architectural solution, not merely a publishing solution.**
  - type: image
    src: "/assets/images/centralization/documentation-evolution.svg"
    alt: "Three conceptual stages: seven independent app documents, reusable fragments, then local event definitions linked to a shared Events chapter."
    caption: "Conceptual illustration. From duplicated documentation to reusable fragments to a modular content architecture."
  - type: heading
    text: "Designing a modular content architecture"
    level: "h2"
  - type: rich_text
    content: |
      I identified two fundamental components of eventing that provided a natural boundary for organizing the documentation.

      **Event definition:** The application-specific logic that defines when an event occurs, determined by each application. Retained within individual application documentation.

      **Event action:** The actions associated with an event, managed centrally by Intelligent Event Processing. Detailed information maintained centrally.

      I proposed a modular documentation model in which each application retains its event definitions, briefly introduces event actions within its own context and directs customers to a central Events chapter for detailed information. This approach aligned information ownership with functional ownership.
  - type: image
    src: "/assets/images/centralization/modular-architecture.svg"
    alt: "Seven application documentation sets retain event definitions and brief event action introductions, with links to the central Events chapter containing concepts, classification, operation and configuration."
    caption: "Conceptual illustration. Retain application context locally. Maintain detailed shared knowledge centrally."
  - type: heading
    text: "Building consensus and driving adoption"
    level: "h2"
  - type: rich_text
    content: |
      The initiative required changes across multiple applications, making stakeholder alignment essential. I demonstrated inconsistencies in event action documentation to the IEP Product Owner and developed a proof of concept across the two applications for which I was responsible.

      I presented the proof of concept to the technical writing team. Following approval from the User Assistance team lead, we moved into implementation across the remaining applications.

      We modularized application documentation, established links to the central pages and retired redundant pages once the new structure was in place.
  - type: heading
    text: "Timeline"
    level: "h3"
  - type: rich_text
    content: |
      - **Months 1–2 — Proof of concept.** Develop and demonstrate the modular architecture using two applications; present to stakeholders and secure team-lead approval.
      - **Months 3–4 — Implementation.** Modularize application documentation, link to central pages and retire redundant content.
  - type: heading
    text: "Creating a knowledge resource, not a content repository"
    level: "h2"
  - type: rich_text
    content: |
      I authored an extensive Events chapter covering the fundamentals of eventing, event classification, how eventing works and how to configure events in SAP Cloud ALM. The chapter provides a deeper explanation of the capability than the previous distributed documentation.

      Positioning Events at the first level of the documentation table of contents established a dedicated entry point for customers seeking to understand eventing without first navigating individual application documentation.
  - type: heading
    text: "Making hidden capabilities discoverable"
    level: "h2"
  - type: rich_text
    content: |
      Much of IEP’s functionality is consumed through reusable UI components embedded within individual applications. Consequently, customers primarily experience eventing within their respective application contexts, with limited exposure to IEP’s distinct capabilities.

      While individual use-case applications inform customers when issues occur, IEP also provides functionality for monitoring event situations and understanding when they are active. The central Events chapter provides an opportunity to communicate this additional functionality and position eventing more holistically within SAP Cloud ALM’s problem resolution workflows.
  - type: heading
    text: "Less redundancy. More knowledge."
    level: "h2"
  - type: rich_text
    content: |
      The initiative reduced the documentation footprint by retiring redundant application-specific pages while expanding the depth and breadth of information available to customers.

      **Reduced maintenance dependencies:** Detailed shared event action information can be updated centrally instead of being independently replicated across multiple applications.

      **Sustainable content ownership:** The architecture continues to be followed. The responsible User Assistance developer can obtain information about event action changes directly from the IEP team.

      **Improved access and discoverability:** Events has a dedicated first-level entry in the documentation, providing a single destination for understanding the capability.

      **Persona-centric documentation:** Administrators and configuration specialists can consult one central reference to understand shared event actions for cross-application and bulk configuration, without repeatedly filtering through individual application documentation. Application-specific event definitions remain in the relevant app documentation.
  - type: heading
    text: "Before and after"
    level: "h3"
  - type: rich_text
    content: |
      | Dimension | Before | After |
      | --- | --- | --- |
      | Shared information | Repeated across applications | Detailed event action information maintained centrally |
      | Content ownership | Distributed across writers | Aligned with functional ownership |
      | Update communication | Dependent on information sharing between writers | Direct access to the responsible product team |
      | Discoverability | Embedded in application documentation | Dedicated first-level Events chapter |
      | Customer journey | Application-by-application exploration | Single entry point for shared eventing information |
  - type: heading
    text: "Reflection"
    level: "h2"
  - type: rich_text
    content: |
      Effective content strategy begins with understanding the architecture of the product, the flow of information within the organization and the needs of the people consuming that information.

      This initiative reinforced my belief that documentation is not simply an output of product development. When approached strategically, it can influence how customers discover, understand and use a product, while improving the operational efficiency of the teams responsible for communicating it.
---
