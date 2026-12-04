# Technical sources and external links

Checked 4 December 2026 for the Dhiphos website redesign. The status column records the final HTTP response to a public GET request after following redirects. Page titles and publisher content were checked separately because some sites serve a verification screen with HTTP 200.

## Physical AI and industrial integration

| Name | What the publisher documents | HTTP result and source |
| --- | --- | --- |
| NVIDIA Omniverse | Libraries for building virtual environments and digital twins, with GPU-accelerated physics, rendering and sensor simulation. | 200. [NVIDIA Omniverse](https://www.nvidia.com/en-us/omniverse/) |
| NVIDIA Cosmos | A physical AI development platform that includes world models and tools for generating or augmenting synthetic training data. | 200. [NVIDIA Cosmos](https://www.nvidia.com/en-us/ai/cosmos/) |
| NVIDIA Isaac and Isaac Sim | Isaac is the wider robotics development platform. Isaac Sim is the framework for physically based robotics simulation, testing and synthetic data generation. | 200 for both. [NVIDIA Isaac](https://developer.nvidia.com/isaac), [NVIDIA Isaac Sim](https://developer.nvidia.com/isaac/sim) |
| NVIDIA Metropolis | A vision AI platform and ecosystem for applications that interpret sensor and video data. | 200. [NVIDIA Metropolis](https://www.nvidia.com/en-us/autonomous-machines/intelligent-video-analytics-platform/) |
| NVIDIA DeepStream SDK | A toolkit for GPU-accelerated streaming analytics. It can process video and other sensor streams in a vision application. | Both older URLs redirect to readable NVIDIA resources with 200. [Developer landing page](https://developer.nvidia.com/deepstream-sdk) → [official DeepStream repository](https://github.com/NVIDIA/DeepStream). [Previous documentation URL](https://docs.nvidia.com/metropolis/deepstream/dev-guide/text/DS_Overview.html) → [current SDK documentation](https://docs.nvidia.com/deepstream/text/DS_Overview) |
| NVIDIA Jetson | Modules and developer kits for embedded AI and robotics at the edge. | 200. [NVIDIA Jetson](https://developer.nvidia.com/embedded-computing) |
| NVIDIA IGX | An industrial-grade edge AI computing platform with hardware, software and support. | 200. [NVIDIA IGX](https://www.nvidia.com/en-us/edge-computing/products/igx/) |
| OpenUSD | Universal Scene Description provides a shared representation and composition model for exchanging and assembling 3D scenes. | 200. [OpenUSD release documentation](https://openusd.org/release/index.html) |
| ROS 2 | A framework, tools and libraries for robotics applications. ROS 2 nodes can exchange messages through defined interfaces. | [ROS](https://ros.org/) redirects to [www.ros.org](https://www.ros.org/). That page and the [ROS 2 documentation](https://docs.ros.org/en/rolling/index.html) returned 200 with an anti-bot screen. The [ROS 2 project's documentation source](https://github.com/ros2/ros2_documentation/blob/rolling/source/First-Steps.rst) returned a readable 200 and confirms these descriptions. |
| OPC UA | OPC Unified Architecture is an interoperability standard with information models and communication services for industrial equipment and software. | 200. [OPC Foundation overview](https://opcfoundation.org/about/opc-technologies/opc-ua/) |
| MQTT | A lightweight publish/subscribe messaging protocol. A publisher and subscriber communicate through a broker. | 200. [MQTT project](https://mqtt.org/) |

These sources support descriptions of technologies a project might use. Any statement about a Dhiphos affiliation or customer installation requires separate company evidence.

## SAP Digital Manufacturing and maintenance

| Source | What it establishes | HTTP result and source |
| --- | --- | --- |
| SAP product overview and FAQ | The product name is **SAP Digital Manufacturing**. SAP describes it as a cloud manufacturing operations management platform. Its FAQ identifies 15.5 as the final release of SAP Manufacturing Execution (ME) and SAP Manufacturing Integration and Intelligence (MII). | The direct request returned 403 Access Denied. The publisher's page and FAQ were readable through the search index. [SAP Digital Manufacturing](https://www.sap.com/products/scm/digital-manufacturing.html) |
| SAP enterprise architecture guidance | Identifies 2027 as the end of mainstream maintenance for ME 15.5 and MII 15.5, with extended maintenance through 2030. | The direct request returned a 403 challenge. Indexed SAP Community article text was readable. [Solution Options for Manufacturing Engineering](https://community.sap.com/t5/enterprise-architecture-knowledge-base/solution-options-for-manufacturing-engineering/ta-p/13642091) |
| SAP transition guidance | Explains why the SAP NetWeaver AS Java 7.5 maintenance dates also apply to ME and MII. It specifies December 2027 for mainstream maintenance and December 2030 for extended maintenance. | The direct request returned a 403 challenge. Indexed SAP Community article text was readable. [Engineering the Transition to SAP Digital Manufacturing](https://community.sap.com/t5/supply-chain-management-blog-posts-by-sap/engineering-the-transition-to-sap-digital-manufacturing/ba-p/14456791) |
| SAP Support | SAP's public knowledge base confirms the NetWeaver platform dates. Its MES guidance directs customers to the Product Availability Matrix for release-specific details. A customer should verify the extended-maintenance terms for its own installation and agreement. | Both public previews returned 200. [SAP KBA 3463462](https://userapps.support.sap.com/sap/support/knowledge/en/3463462), [SAP KBA 3652692](https://userapps.support.sap.com/sap/support/knowledge/en/3652692) |

## Privacy and company profile

| Reference | What it establishes | HTTP result and source |
| --- | --- | --- |
| Google consent mode | Google's tags respond to the visitor's consent state. Its setup guide distinguishes basic and advanced implementations and explains when cookieless pings may be sent after consent is denied. | Both pages returned 200. [Consent mode overview](https://developers.google.com/tag-platform/security/concepts/consent-mode), [Google consent mode setup](https://support.google.com/google-ads/answer/14009635?hl=en) |
| GitHub Pages | GitHub documents that it logs visitors' IP addresses for security when they visit a GitHub Pages site. | 200. The linked page includes the data collection section. [GitHub Pages data collection](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection) |
| Google privacy policy | Google's public policy describes how it handles information across its services. The Dhiphos notice links visitors to that policy. | 200. [Google Privacy Policy](https://policies.google.com/privacy) |
| DHIPHOS on LinkedIn | The public company URL returned a page titled “DHIPHOS” on LinkedIn. | 200. [DHIPHOS company profile](https://www.linkedin.com/company/dhiphos) |

No tested address returned 404 or 410. The ROS verification screens and SAP access restrictions are recorded above so future reviews can repeat the content checks using the publisher's documentation or indexed article.
