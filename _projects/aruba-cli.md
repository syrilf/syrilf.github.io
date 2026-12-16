---
title: A Better Way to Find Commands
description: UX · Documentation redesign
cover: ''
cover_alt: ''
tags: []
categories:
  - design
  - writing
permalink: /aruba-cli.html
homepage_order: 3
project_details:
  card_title: Better Way to Find Commands
  eyebrow: Case study / 03 / UX · Information architecture · Technical communication
  intro: From fragmented documentation to a unified information experience.
  meta_description: A self-initiated redesign of the Aruba CLI Bank, unifying technical reference documentation through intuitive navigation and a modular publishing architecture.
  artwork:
    background: '#e9bda7'
    foreground: '#30211d'
    label: SF / Selected work / 03
    headline: |-
      A better way
      to find commands.
    caption: UX · Documentation redesign ↗
    project_caption: Information architecture · Modular design · Development
  facts:
    - label: Organization / Year
      value: Aruba Networks / 2017
    - label: My role
      value: Initiator, designer and developer
    - label: Duration / Tools
      value: 4 months / MadCap Flare, CSS
  note: ''
  skills: UX design / Information architecture / Content strategy / Technical communication / Modular design / CSS
  next_project: /writing-workshops.html
modules: []
---

## Overview

The Aruba CLI Bank is a technical reference for the Command Line Interface (CLI) commands used to configure Aruba networking devices. Customers, network administrators and advanced users rely on it to manage network settings and perform bulk configurations.

In my first role as a technical writer, I frequently consulted the CLI Bank to write and update product documentation and answer product-related questions. The friction I encountered led me to initiate a four-month redesign, which I owned from concept to development.

## The challenge

The existing publication presented commands in a long alphabetical side navigation. Finding a command beginning with a letter near the end of the alphabet meant sifting through many unrelated entries. The pages also underutilized available screen space.

![](/assets/images/uploads/aruba%20before.png "Layout before the redesign")

CLI references for different networking products were scattered across their respective help publications. I saw an opportunity to simplify navigation while bringing these separate resources together.

## The design approach

**Borrowing from the familiar.** Because commands were already organized alphabetically, a dictionary offered a natural mental model. I grouped commands by their initial letters and introduced an interactive A–Z index, allowing users to jump directly to the relevant group.

![](/assets/images/uploads/homepagedesign.png "Homepage Design")

**Designing for continuity.** Contextual quick links on command detail pages made it possible to move between entries within the same alphabetical group without returning to the index. I also reintroduced and enhanced search as an alternative to browsing.

![](/assets/images/uploads/content%20page%20layout.png "Content Page Redesign")

**Creating a single destination.** I consolidated the CLI guides from different networking product lines into one website, enabling users to switch between product references more easily.

![](/assets/images/uploads/bank%20architecture.png)

<!-- Optional: Insert approved before-and-after screenshots here using figure and img elements. -->

## Prototyping and validation

I developed a prototype and sought feedback from colleagues, customers, partners and subject matter experts. Their input helped validate the approach and secure approval before implementation.

## Designing for scalability

The solution needed to work across products within MadCap Flare, the existing documentation authoring and publishing platform. I developed a reusable skin using its native components and custom CSS, separating the interface design from product-specific content.

I worked with MadCap's support team to understand the platform's capabilities and limitations, and identify viable approaches to implementation. I also optimized the publishing setup so that each product could run its own builds independently while retaining a consistent interface.

<!-- Optional: Insert an approved diagram of the reusable skin and independent publishing workflows here. -->

## My contribution

I initiated and managed the project end to end, including problem identification, information architecture, interface design, prototyping, stakeholder validation, development and publishing architecture optimization.

## Impact

Launched in 2017, the redesigned CLI Bank was adopted across Aruba's CLI-enabled networking product lines. Engineers and field technicians appreciated the publication in community discussions, and it was recommended by users on Reddit.

The CLI Bank continues to serve as a technical reference. Its modular design enabled a consistent information experience while supporting independent product publishing workflows.

[Explore the live CLI Bank ↗](https://arubanetworking.hpe.com/techdocs/CLI-Bank/Content/Home.htm){: .pill target="\_blank" rel="noopener noreferrer"}

[Read the community discussion ↗](https://www.reddit.com/r/ArubaNetworks/comments/lembk8/cool_link_aruba_aos_cli_bank/){: .resume target="\_blank" rel="noopener noreferrer"}

## Reflection

Meaningful design can begin with everyday friction. This project taught me the value of recognizing familiar information patterns, translating them into practical interfaces and building systems that scale beyond the immediate problem.
