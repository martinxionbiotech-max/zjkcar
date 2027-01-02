export type LegalSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type LegalDoc = {
  title: string;
  description: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
};

const updated = "2026-12-06";

const contactZh = "如对本页有疑问，请通过 info@zjktravel.com 或电话 (微信）： 153 2433 7506 联系我们。";

const contactEn = "If you have questions about this page, contact us at info@zjktravel.com or +86 153 2433 7506.";

export const legalDocs: Record<string, { zh: LegalDoc; en: LegalDoc }> = {
  privacy: {
    zh: {
      title: "隐私政策",
      description: "了解 zjkcar.com 与 ZJK Outdoor Transit 如何收集、使用、共享、保存和保护个人信息，以及如何行使访问、更正、删除等权利。",
      updated,
      intro: "本隐私政策适用于 zjkcar.com 以及由张家口美景国际旅行社有限公司运营的 ZJK Outdoor Transit 相关咨询、报价和包车服务。我们只收集完成咨询、预订和服务所必需的信息，并按照适用的个人信息保护法律处理这些信息。",
      sections: [
        {
          heading: "1. 我们收集的信息",
          paragraphs: [
            "当您通过电话、微信、电子邮件或网站联系表单向我们咨询时，我们可能收集您主动提供的信息。我们不会要求与行程无关的敏感个人信息。",
            "在您使用网站时，服务器和基础安全服务可能记录必要的技术日志，用于保障网站可用性和安全。"
          ],
          bullets: [
            "联系方式：姓名、电话、微信、电子邮箱",
            "行程信息：出发地、目的地、日期、人数、行李和活动安排",
            "服务信息：车型偏好、航班或车次、酒店位置、特殊需求",
            "沟通记录：您与我们的咨询内容和服务确认信息",
            "技术日志：IP 地址、浏览器类型、访问时间和错误日志"
          ]
        },
        {
          heading: "2. 我们如何使用信息",
          paragraphs: [
            "我们使用这些信息来回复咨询、判断车辆和服务结构、准备报价、协调合作机构、完成预订、处理变更和提供售后支持。",
            "在必要时，我们也会用于安全核查、纠纷处理、发票和依法配合监管要求。我们不会出售您的个人信息。"
          ]
        },
        {
          heading: "3. 共享与委托处理",
          paragraphs: [
            "为了完成包车服务，我们可能需要把必要的行程信息提供给具备相应资质的合作运输机构、司机、酒店或活动服务方。我们只提供完成服务所必需的信息。",
            "我们可能使用云托管、电子邮件、网站安全和通信服务作为受托处理方。这些服务商仅在其服务范围内处理信息。"
          ]
        },
        {
          heading: "4. 保存期限与安全",
          paragraphs: [
            "我们仅在完成咨询、服务、财务记录、争议处理和法律义务所需的期限内保存信息。超过必要期限后，我们会删除或匿名化处理。",
            "我们采用访问控制、传输加密、最小权限和必要的安全措施保护信息。但任何互联网传输和存储都不能保证绝对安全。"
          ]
        },
        {
          heading: "5. 您的权利",
          paragraphs: [
            "在适用法律允许的范围内，您可以请求访问、更正、删除或限制处理您的个人信息，也可以撤回同意或提出投诉。",
            "为保护信息安全，我们可能需要验证您的身份。某些信息可能因法律、财务或争议处理义务而不能立即删除。"
          ]
        },
        {
          heading: "6. Cookie 与第三方链接",
          paragraphs: [
            "网站可能使用必要的 Cookie 或类似技术维持基本功能和安全。若未来启用分析或广告 Cookie，我们会更新说明并在需要时征得同意。",
            "网站可能链接到第三方网站。第三方网站的隐私做法由其自行负责，建议您阅读其政策。"
          ]
        },
        {
          heading: "7. 未成年人、跨境与更新",
          paragraphs: [
            "我们的服务主要面向成年人。未成年人应在监护人同意和陪同下使用我们的服务。",
            "如果服务涉及跨境处理，我们会按照适用法律采取必要措施。我们可能更新本政策，更新版本会发布在本页并标注日期。"
          ]
        },
        {
          heading: "8. 联系我们",
          paragraphs: [contactZh]
        }
      ]
    },
    en: {
      title: "Privacy Policy | ZJK Outdoor Transit",
      description: "How ZJK Outdoor Transit collects, uses, shares, stores and protects personal information for inquiries and charters, and how to exercise privacy rights.",
      updated,
      intro: "This Privacy Policy applies to zjkcar.com and to inquiries, quotations and charter services operated by Zhangjiakou Meijing International Travel Agency Co., Ltd. under the ZJK Outdoor Transit brand. We collect only what is necessary for an inquiry, booking and service, and handle it under applicable personal-information law.",
      sections: [
        {
          heading: "1. Information we collect",
          paragraphs: [
            "When you contact us by phone, WeChat, email or a website form, we may collect information you provide. We do not ask for sensitive personal information unrelated to the trip.",
            "When you use the site, our hosting and security providers may record necessary technical logs to keep the site available and secure."
          ],
          bullets: [
            "Contact details: name, phone, WeChat, email",
            "Trip details: origin, destination, dates, group size, luggage and activities",
            "Service details: vehicle preference, flight or train, hotel, special needs",
            "Communication records: inquiries and booking confirmations",
            "Technical logs: IP address, browser type, access time and error logs"
          ]
        },
        {
          heading: "2. How we use information",
          paragraphs: [
            "We use the information to answer inquiries, assess vehicle and service structure, prepare quotations, coordinate qualified partners, complete bookings, handle changes and provide support.",
            "Where necessary, we also use it for safety checks, dispute handling, invoicing and compliance with regulatory requirements. We do not sell personal information."
          ]
        },
        {
          heading: "3. Sharing and processors",
          paragraphs: [
            "To deliver a charter, we may share necessary trip details with qualified transport providers, drivers, hotels or activity suppliers. We provide only what the service requires.",
            "We may use cloud hosting, email, website security and communication services as processors. They process information only within their service scope."
          ]
        },
        {
          heading: "4. Retention and security",
          paragraphs: [
            "We retain information only for the period needed for inquiries, services, financial records, dispute handling and legal obligations. When that period ends, we delete or anonymise it.",
            "We use access controls, encrypted transmission, least privilege and other safeguards. No internet transmission or storage is absolutely secure."
          ]
        },
        {
          heading: "5. Your rights",
          paragraphs: [
            "Where applicable law allows, you may request access, correction, deletion or restriction, withdraw consent or make a complaint.",
            "We may need to verify identity. Some information may not be deleted immediately because of legal, financial or dispute obligations."
          ]
        },
        {
          heading: "6. Cookies and third-party links",
          paragraphs: [
            "The site may use necessary cookies or similar technology for basic functions and security. If analytics or advertising cookies are introduced, we will update this notice and obtain consent where required.",
            "The site may link to third-party websites. Their privacy practices are their own; read their policies."
          ]
        },
        {
          heading: "7. Minors, transfers and updates",
          paragraphs: [
            "Our services are intended mainly for adults. Minors should use them with guardian consent and supervision.",
            "Where a transfer is involved, we take measures required by applicable law. We may update this policy; the new version will be posted here with a date."
          ]
        },
        {
          heading: "8. Contact",
          paragraphs: [contactEn]
        }
      ]
    }
  },

  terms: {
    zh: {
      title: "服务条款",
      description: "了解 ZJK Outdoor Transit 包车服务的咨询报价、预订付款、行程变更、取消退款、乘客行李、延误、责任保险及服务边界等条款。",
      updated,
      intro: "本条款适用于 zjkcar.com 上的咨询、报价和由张家口美景国际旅行社有限公司运营的包车相关服务。具体车辆、路线、费用和取消规则以订单确认单、合同和实际确认信息为准。",
      sections: [
        {
          heading: "1. 服务主体与范围",
          paragraphs: [
            "本站由张家口美景国际旅行社有限公司运营。包车服务由具备相应合法经营资质的合作机构提供，具体承运车辆、司机和服务方以订单确认信息为准。",
            "我们提供的是行程咨询、车辆协调和带司机用车服务，不提供自驾租车、专业登山向导、救援或医疗诊断。"
          ]
        },
        {
          heading: "2. 报价与确认",
          paragraphs: [
            "网站展示的路线、公里数和时间仅为参考，不构成固定报价。报价取决于人数、行李、车型、日期、路线、等待、停车、住宿和司机安排。",
            "只有在我们发出确认并收到约定的定金或全款后，服务才视为成立。口头询价不构成车辆保留。"
          ]
        },
        {
          heading: "3. 付款、发票与变更",
          paragraphs: [
            "付款方式、发票类型和开票主体在确认单中说明。需要发票的客户应在预订时提供准确的开票信息。",
            "行程变更可能影响车辆、价格和可用性。变更需经双方确认；已产生的费用可能不予退还。"
          ]
        },
        {
          heading: "4. 取消与退款",
          paragraphs: [
            "取消、改期和退款适用本页及确认单中的规则。不同车型、日期和供应商可能有不同条件。",
            "因天气、道路、景区或不可抗力导致服务无法按计划执行时，我们会优先协商改期、调整路线或退款；具体以确认单和实际成本为准。"
          ]
        },
        {
          heading: "5. 乘客与行李",
          paragraphs: [
            "乘客应提供真实的人数、行李和装备信息，遵守车辆和安全要求，不得要求司机超载、超速、进入禁止区域或违反道路管理规定。",
            "超大行李、雪具、自行车、宠物和危险品必须提前说明。未申报可能导致无法装载或产生额外费用。"
          ]
        },
        {
          heading: "6. 延误、天气与不可抗力",
          paragraphs: [
            "道路、航班、铁路、天气、交通管制和景区管理可能造成延误。我们会合理调整，但不对超出合理控制范围的事件作绝对时间保证。",
            "因不可抗力产生的额外等待、住宿或改道费用，按实际发生和确认单处理。"
          ]
        },
        {
          heading: "7. 责任与保险",
          paragraphs: [
            "我们要求合作运输机构具备合法资质，并按国家及地方要求配置相应保险。车辆保险、承运人责任险、旅行社责任险等具体险种和保额以保单及确认单为准。",
            "保险理赔不覆盖所有情形。乘客应如实说明需求，并遵守安全提示；因乘客自身过错、隐瞒信息或擅自变更行程造成的损失，按法律和合同处理。"
          ]
        },
        {
          heading: "8. 知识产权、第三方与争议",
          paragraphs: [
            "本站文字、图表和版面受适用法律保护。未经许可不得复制用于商业用途。",
            "本站可能包含第三方链接。我们不对第三方内容和服务作保证。争议应先协商；协商不成，适用中华人民共和国法律并有管辖权的法院处理。"
          ]
        },
        {
          heading: "9. 联系我们",
          paragraphs: [contactZh]
        }
      ]
    },
    en: {
      title: "Terms of Service | ZJK Outdoor Transit",
      description: "Terms for ZJK Outdoor Transit inquiries, quotations, bookings, payments, changes, cancellations, passenger rules, liability and service boundaries.",
      updated,
      intro: "These terms apply to inquiries, quotations and charter-related services on zjkcar.com operated by Zhangjiakou Meijing International Travel Agency Co., Ltd. The vehicle, route, price and cancellation terms in the booking confirmation and contract control.",
      sections: [
        {
          heading: "1. Operator and scope",
          paragraphs: [
            "This site is operated by Zhangjiakou Meijing International Travel Agency Co., Ltd. Charter services are provided by qualified partner operators; the actual vehicle, driver and provider are stated in the booking confirmation.",
            "We provide trip planning, vehicle coordination and driver-assisted transport. We do not provide self-drive rental, professional mountain guiding, rescue or medical diagnosis."
          ]
        },
        {
          heading: "2. Quotes and confirmation",
          paragraphs: [
            "Routes, distances and times shown on the site are references, not fixed quotes. Price depends on people, luggage, vehicle, dates, route, waiting, parking, accommodation and driver arrangements.",
            "A service is confirmed only when we issue a confirmation and receive the agreed deposit or full payment. A verbal inquiry does not reserve a vehicle."
          ]
        },
        {
          heading: "3. Payment, invoices and changes",
          paragraphs: [
            "Payment methods, invoice type and billing entity are stated in the confirmation. Clients needing an invoice should provide accurate details at booking.",
            "Changes may affect vehicle, price and availability. Changes require mutual confirmation; costs already incurred may not be refundable."
          ]
        },
        {
          heading: "4. Cancellation and refunds",
          paragraphs: [
            "Cancellation, rescheduling and refunds follow this page and the booking confirmation. Different vehicles, dates and suppliers may have different conditions.",
            "If weather, roads, scenic-area rules or force majeure prevent the planned service, we will first discuss rescheduling, route changes or refunds, subject to the confirmation and actual costs."
          ]
        },
        {
          heading: "5. Passengers and luggage",
          paragraphs: [
            "Passengers must provide accurate numbers, luggage and gear details, follow vehicle and safety requirements, and must not ask the driver to overload, speed, enter prohibited areas or violate road rules.",
            "Oversized luggage, ski gear, bicycles, pets and hazardous items must be declared. Undeclared items may not fit or may incur extra costs."
          ]
        },
        {
          heading: "6. Delays, weather and force majeure",
          paragraphs: [
            "Roads, flights, trains, weather, traffic control and scenic-area management can cause delays. We will make reasonable adjustments but do not guarantee absolute timing beyond our reasonable control.",
            "Additional waiting, accommodation or rerouting costs caused by force majeure are handled according to actual costs and the confirmation."
          ]
        },
        {
          heading: "7. Liability and insurance",
          paragraphs: [
            "We require partner transport providers to hold lawful operating qualifications and to carry insurance required by national and local rules. Specific vehicle insurance, carrier liability insurance and travel-agency liability insurance are subject to the policy and confirmation.",
            "Insurance does not cover every situation. Passengers must describe their needs accurately and follow safety instructions. Loss caused by passenger fault, withheld information or unauthorised itinerary changes is handled under law and contract."
          ]
        },
        {
          heading: "8. IP, third parties and disputes",
          paragraphs: [
            "Site text, diagrams and layout are protected by applicable law and may not be copied for commercial use without permission.",
            "The site may link to third parties. We do not warrant their content or services. Disputes should first be discussed; otherwise they are governed by the laws of the People's Republic of China and the competent court."
          ]
        },
        {
          heading: "9. Contact",
          paragraphs: [contactEn]
        }
      ]
    }
  },

  refund: {
    zh: {
      title: "取消与退款政策",
      description: "了解 ZJK Outdoor Transit 包车订单的取消条件、改期费用、天气与道路影响、未出现处理及退款流程，具体以确认单、合同和供应商规则为准。",
      updated,
      intro: "包车服务涉及车辆、司机和合作机构的预留，取消和改期会产生实际成本。以下为一般原则，具体订单以确认单、合同和供应商规则为准。",
      sections: [
        {
          heading: "1. 客户取消",
          paragraphs: [
            "客户取消时，退款取决于取消时间、车型、日期、供应商和已发生成本。临近出发、节假日、雪季和大型活动期间，车辆和司机更难重新安排，取消条件可能更严格。",
            "确认单应列明定金、全款、免费改期窗口和不可退费用。未在确认单中列明的费用，不应单方面收取。"
          ]
        },
        {
          heading: "2. 客户改期",
          paragraphs: [
            "改期需经双方确认，并取决于车辆和司机可用性。改期可能产生差价、停车、住宿或供应商变更费用。",
            "已发生的费用（如司机住宿、特殊车辆预留、通行证或保险）可能无法退还。"
          ]
        },
        {
          heading: "3. 我方或供应商取消",
          paragraphs: [
            "因车辆故障、司机不可用或供应商原因无法提供服务时，我们会优先安排替代车辆或改期；无法安排的，按未履行部分退款。",
            "我们不会以“升级车型”为由强制增加未确认的费用。"
          ]
        },
        {
          heading: "4. 天气、道路与不可抗力",
          paragraphs: [
            "降雪、结冰、暴雨、地质灾害、道路管制、景区关闭、公共卫生事件等可能影响服务。我们会优先协商改期、调整路线或取消。",
            "因不可抗力产生的额外等待、住宿或改道费用，按实际发生和确认单处理；未发生的服务费用应按未履行部分处理。"
          ]
        },
        {
          heading: "5. 未出现与迟到",
          paragraphs: [
            "客户未按约定出现且无法联系时，司机可能按确认单的等待规则离开，已发生费用可能不予退还。",
            "客户迟到时，应尽快联系司机或联系人。等待时间和后续行程影响按确认单处理。"
          ]
        },
        {
          heading: "6. 退款流程",
          paragraphs: [
            "退款请求应以书面或可留存的方式提出，并提供订单信息、付款凭证和退款账户。",
            "我们在核实订单、实际成本和服务履行情况后处理退款。银行、支付平台或跨境支付的处理时间不在我们的控制范围内。"
          ]
        },
        {
          heading: "7. 争议与联系",
          paragraphs: [
            "对退款金额有异议时，请先提供订单和费用明细，我们会按确认单和实际成本核对。",
            contactZh
          ]
        }
      ]
    },
    en: {
      title: "Cancellation and Refund Policy",
      description: "Cancellation and refund policy for ZJK Outdoor Transit charter bookings, covering timing, rescheduling, weather, no-shows, incurred costs and refunds.",
      updated,
      intro: "A charter booking reserves a vehicle, driver and partner capacity, so cancellation and rescheduling have real costs. The following are general principles; the booking confirmation, contract and supplier rules control the specific order.",
      sections: [
        {
          heading: "1. Customer cancellation",
          paragraphs: [
            "Refunds depend on when you cancel, the vehicle, dates, supplier and costs already incurred. Near departure, on holidays, in ski season and around major events, vehicles and drivers are harder to rebook, so conditions may be stricter.",
            "The confirmation should state the deposit, full payment, free-change window and non-refundable costs. Costs not stated in the confirmation should not be imposed unilaterally."
          ]
        },
        {
          heading: "2. Rescheduling",
          paragraphs: [
            "Rescheduling requires mutual confirmation and depends on vehicle and driver availability. It may create a price difference, parking, accommodation or supplier-change costs.",
            "Costs already incurred, such as driver accommodation, special vehicle reservation, permits or insurance, may not be refundable."
          ]
        },
        {
          heading: "3. Cancellation by us or a supplier",
          paragraphs: [
            "If a vehicle failure, unavailable driver or supplier issue prevents service, we will first arrange a replacement or reschedule. If that is not possible, the unperformed part is refunded.",
            "We will not force an unconfirmed upgrade fee under the label of a vehicle upgrade."
          ]
        },
        {
          heading: "4. Weather, roads and force majeure",
          paragraphs: [
            "Snow, ice, heavy rain, geological events, road control, scenic-area closure or public-health events may affect service. We will first discuss rescheduling, route changes or cancellation.",
            "Additional waiting, accommodation or rerouting costs caused by force majeure are handled against actual costs and the confirmation; fees for unperformed service are handled as an unperformed portion."
          ]
        },
        {
          heading: "5. No-show and lateness",
          paragraphs: [
            "If the customer does not appear and cannot be reached, the driver may leave under the waiting rule in the confirmation, and costs already incurred may not be refunded.",
            "If the customer is late, contact the driver or coordinator as soon as possible. Waiting and downstream impact follow the confirmation."
          ]
        },
        {
          heading: "6. Refund process",
          paragraphs: [
            "Submit refund requests in writing or another retainable form, with the order details, payment proof and refund account.",
            "We process the refund after checking the order, actual costs and service performed. Bank, payment-platform or cross-border processing times are outside our control."
          ]
        },
        {
          heading: "7. Disputes and contact",
          paragraphs: [
            "If you disagree with a refund amount, provide the order and cost breakdown first; we will check it against the confirmation and actual costs.",
            contactEn
          ]
        }
      ]
    }
  },

  disclaimer: {
    zh: {
      title: "免责声明",
      description: "本免责声明说明 zjkcar.com 信息与路线内容的参考性质、徒步滑雪等户外活动风险、第三方服务责任、保险范围、外部链接边界及合同优先原则。",
      updated,
      intro: "本免责声明适用于 zjkcar.com 的信息、图表、路线说明和包车咨询。网站内容用于行程规划参考，不构成专业安全、医疗、法律或保险建议。",
      sections: [
        {
          heading: "1. 信息仅供参考",
          paragraphs: [
            "道路、景区、天气、交通管理、雪场运营和高铁班次会变化。我们尽力保持信息准确，但不对过期或第三方信息的完整性作保证。",
            "出发前应以官方公告、现场信息和确认单为准。"
          ]
        },
        {
          heading: "2. 户外活动风险",
          paragraphs: [
            "徒步、登山、滑雪、露营、骑行和越野跑具有固有风险。路线难度、天气、装备、体力和队伍经验需要由参与者自行判断。",
            "我们不提供专业登山向导、救援或医疗诊断。车辆不能替代安全计划和专业服务。"
          ]
        },
        {
          heading: "3. 第三方服务",
          paragraphs: [
            "包车服务由具备合法经营资质的合作机构提供。酒店、景区、雪场、租赁商和活动供应商由其自行承担责任。",
            "我们不对第三方未履行、服务质量或政策变化作绝对保证，但会协助沟通和合理处理。"
          ]
        },
        {
          heading: "4. 保险与责任",
          paragraphs: [
            "我们要求合作运输机构按国家及地方要求配置相应保险，包括车辆保险、承运人责任险及适用的旅行社责任险。具体险种、保额、除外责任和理赔条件以保单及确认单为准。",
            "保险不覆盖所有损失。因参与者自身过错、隐瞒信息、擅自离队或违反安全规定造成的损失，按法律和合同处理。"
          ]
        },
        {
          heading: "5. 外部链接与知识产权",
          paragraphs: [
            "本站外部链接仅为核对信息方便，不代表我们认可或担保第三方内容。",
            "本站文字、图表和版面受法律保护。未经许可不得复制、改编或用于商业用途。"
          ]
        },
        {
          heading: "6. 保险凭证与合同优先",
          paragraphs: [
            "如对资质、保险范围或责任边界有疑问，请在预订前要求查看适用证照和保单信息。具体服务以确认单、合同和保单为准；本页不替代正式法律意见。"
          ]
        },
        {
          heading: "7. 联系",
          paragraphs: [contactZh]
        }
      ]
    },
    en: {
      title: "Disclaimer | ZJK Outdoor Transit",
      description: "Disclaimer on the reference nature of zjkcar.com content, outdoor activity risk, third-party services, insurance, liability and contract priority.",
      updated,
      intro: "This disclaimer applies to information, diagrams, route notes and charter inquiries on zjkcar.com. The content is for trip planning reference and is not professional safety, medical, legal or insurance advice.",
      sections: [
        {
          heading: "1. Information is a reference",
          paragraphs: [
            "Roads, scenic areas, weather, traffic control, ski operations and rail schedules change. We try to keep information accurate but do not warrant the completeness of outdated or third-party information.",
            "Before departure, rely on official notices, on-site information and the booking confirmation."
          ]
        },
        {
          heading: "2. Outdoor risk",
          paragraphs: [
            "Hiking, mountaineering, skiing, camping, cycling and trail running carry inherent risk. Route difficulty, weather, gear, fitness and team experience must be judged by the participants.",
            "We do not provide professional mountain guiding, rescue or medical diagnosis. A vehicle is not a substitute for a safety plan or professional service."
          ]
        },
        {
          heading: "3. Third-party services",
          paragraphs: [
            "Charter services are provided by qualified partner operators. Hotels, scenic areas, ski resorts, rental providers and activity suppliers are responsible for their own services.",
            "We do not guarantee every third-party outcome or policy change, but we will assist with communication and reasonable resolution."
          ]
        },
        {
          heading: "4. Insurance and liability",
          paragraphs: [
            "We require partner transport providers to carry insurance required by national and local rules, including vehicle insurance, carrier liability insurance and, where applicable, travel-agency liability insurance. Specific coverage, limits, exclusions and claims are subject to the policy and confirmation.",
            "Insurance does not cover every loss. Loss caused by participant fault, withheld information, leaving the group or violating safety rules is handled under law and contract."
          ]
        },
        {
          heading: "5. External links and IP",
          paragraphs: [
            "External links are provided for verification convenience and do not imply endorsement or guarantee of third-party content.",
            "Site text, diagrams and layout are protected by law and may not be copied, adapted or used commercially without permission."
          ]
        },
        {
          heading: "6. Contact",
          paragraphs: [contactEn]
        }
      ]
    }
  },

  cookies: {
    zh: {
      title: "Cookie 政策",
      description: "了解 zjkcar.com 如何使用必要、偏好、分析及第三方 Cookie 和类似技术，并说明保存期限、第三方处理以及浏览器设置与同意管理方式。",
      updated,
      intro: "本政策说明 zjkcar.com 如何使用 Cookie 和类似技术。我们尽量只使用维持网站基本功能、安全和必要统计所需的技术。",
      sections: [
        {
          heading: "1. 什么是 Cookie",
          paragraphs: [
            "Cookie 是网站存放在浏览器中的小型文本文件，用于记住设置、维持安全会话或统计访问情况。类似技术还包括本地存储和像素标签。"
          ]
        },
        {
          heading: "2. 我们可能使用的类型",
          paragraphs: [
            "当前网站以静态内容和基础安全为主。若未来启用分析、嵌入内容或广告，我们会相应更新本政策。"
          ],
          bullets: [
            "必要 Cookie：维持页面、安全和基本功能",
            "偏好 Cookie：记住语言或显示选择",
            "分析 Cookie：了解页面访问和性能（如启用）",
            "第三方 Cookie：嵌入地图、视频或分析服务（如启用）"
          ]
        },
        {
          heading: "3. 管理与同意",
          paragraphs: [
            "您可以通过浏览器设置删除或阻止 Cookie。阻止必要 Cookie 可能影响网站功能。",
            "在需要同意的地区，我们会在启用非必要 Cookie 前提供同意机制。"
          ]
        },
        {
          heading: "4. 第三方与更新",
          paragraphs: [
            "第三方服务商可能在其域内设置 Cookie。请阅读其政策。",
            "我们可能更新本政策，更新版本会发布在本页并标注日期。"
          ]
        },
        {
          heading: "5. 保存期限、跨境与安全",
          paragraphs: [
            "必要 Cookie 通常只在会话或短期安全窗口内有效；偏好 Cookie 可能保存更久，以便记住语言或显示选择；分析 Cookie 的期限取决于具体服务。",
            "如果使用境外托管、分析或嵌入服务，相关技术信息可能在其服务器处理。我们会选择有合理安全措施的服务商，并按照适用法律处理跨境问题。",
            "您可以通过浏览器清除 Cookie、使用隐私模式或调整跟踪保护。清除后，语言和显示偏好可能需要重新选择。",
            "如果浏览器、插件或网络策略阻止必要 Cookie，页面显示、语言切换或安全校验可能受到影响。此类拦截由您的浏览器或网络环境决定，我们无法远程更改。"
          ]
        },
        {
          heading: "6. 联系",
          paragraphs: [contactZh]
        }
      ]
    },
    en: {
      title: "Cookie Policy | ZJK Outdoor Transit",
      description: "Learn how zjkcar.com uses cookies and similar technologies, why they are stored, how third parties may use them and how to manage choices in your browser.",
      updated,
      intro: "This policy explains how zjkcar.com uses cookies and similar technologies. We aim to use only what is needed for basic site functions, security and essential measurement.",
      sections: [
        {
          heading: "1. What cookies are",
          paragraphs: [
            "Cookies are small text files stored by a website in your browser to remember settings, maintain a secure session or measure visits. Similar technologies include local storage and pixels."
          ]
        },
        {
          heading: "2. Types we may use",
          paragraphs: [
            "The site currently relies mainly on static content and basic security. If analytics, embedded content or advertising are introduced, this policy will be updated."
          ],
          bullets: [
            "Necessary cookies: page, security and basic functions",
            "Preference cookies: language or display choices",
            "Analytics cookies: page visits and performance, if enabled",
            "Third-party cookies: embedded maps, video or analytics, if enabled"
          ]
        },
        {
          heading: "3. Managing and consent",
          paragraphs: [
            "You can delete or block cookies in your browser. Blocking necessary cookies may affect site functions.",
            "Where consent is required, we will provide a consent mechanism before enabling non-essential cookies."
          ]
        },
        {
          heading: "4. Third parties and updates",
          paragraphs: [
            "Third-party providers may set cookies on their own domains. Read their policies.",
            "We may update this policy; the new version will be posted here with a date."
          ]
        },
        {
          heading: "5. Retention, transfers and security",
          paragraphs: [
            "Necessary cookies usually last for a session or a short security window; preference cookies may last longer to remember language or display choices; analytics cookies depend on the provider.",
            "If overseas hosting, analytics or embedded services are used, technical information may be processed on their servers. We choose providers with reasonable safeguards and handle transfers under applicable law.",
            "You can clear cookies, use a private window or adjust browser tracking protection. After clearing, language and display preferences may need to be set again."
          ]
        },
        {
          heading: "6. Contact",
          paragraphs: [contactEn]
        }
      ]
    }
  },

  legal: {
    zh: {
      title: "法律声明与运营主体",
      description: "了解 ZJK Outdoor Transit 运营方张家口美景国际旅行社有限公司、包车合作机构资质、保险安排、服务边界、投诉渠道及知识产权声明。",
      updated,
      intro: "本页说明 zjkcar.com 的运营主体、服务边界、合作机构资质、保险安排和投诉渠道。具体订单以确认单和合同为准。",
      sections: [
        {
          heading: "1. 运营主体",
          paragraphs: [
            "zjkcar.com 由张家口美景国际旅行社有限公司运营，品牌名为 ZJK Outdoor Transit。公司地址、电话和邮箱以本页及网站页脚信息为准。",
            "我们提供旅行咨询、行程协调和带司机包车相关服务，不提供自驾租车、专业救援或医疗诊断。"
          ]
        },
        {
          heading: "2. 服务资质声明",
          paragraphs: [
            "我们提供的包车服务均由具备合法经营资质的机构提供。我们要求合作机构持有适用的营业执照、旅行社业务经营许可证、道路运输经营许可证、车辆营运证及司机从业资格等证件，并在合作前进行核验。",
            "具体承运机构、车辆和司机以订单确认信息为准。客户可在签约前要求核验相关证照和保险凭证。"
          ]
        },
        {
          heading: "3. 保险声明",
          paragraphs: [
            "我们要求合作运输机构按照国家和地方现行要求配置全面保险覆盖，包括机动车交通事故责任强制保险、商业第三者责任险、车上人员责任险或承运人责任险；涉及旅行社责任的部分，按适用要求配置旅行社责任保险。",
            "具体险种、保额、除外责任和理赔条件以保单、合同和确认单为准。保险不能替代个人旅行保险、户外保险或医疗判断。"
          ]
        },
        {
          heading: "4. 服务边界",
          paragraphs: [
            "车辆负责按确认路线提供交通服务，不承担领队、登山向导、救援或医疗职责。乘客应遵守安全提示，不得要求司机超载、超速、进入禁止区域或违反道路管理规定。",
            "天气、道路、景区和交通管理可能改变行程；我们会在合理范围内协助调整。"
          ]
        },
        {
          heading: "5. 投诉与争议",
          paragraphs: [
            "如对服务有异议，请先通过电话或邮箱提供订单号、日期、费用和事实说明，我们会按确认单和实际服务核对。",
            "争议应先协商；协商不成，适用中华人民共和国法律并有管辖权的法院处理。"
          ]
        },
        {
          heading: "6. 知识产权与外部链接",
          paragraphs: [
            "本站文字、图表、版面和品牌标识受法律保护。未经书面许可，不得复制、改编或用于商业用途。",
            "外部链接仅为核对信息方便，不代表我们对第三方内容作出保证。"
          ]
        },
        {
          heading: "7. 联系",
          paragraphs: [contactZh]
        }
      ]
    },
    en: {
      title: "Legal Notice and Operator",
      description: "Operator identity, service qualifications, insurance, service boundaries, complaints, intellectual property and external links for ZJK Outdoor Transit.",
      updated,
      intro: "This page explains the operator of zjkcar.com, service boundaries, partner qualifications, insurance arrangements and complaint channels. The booking confirmation and contract control each order.",
      sections: [
        {
          heading: "1. Operator",
          paragraphs: [
            "zjkcar.com is operated by Zhangjiakou Meijing International Travel Agency Co., Ltd. under the ZJK Outdoor Transit brand. The company address, phone and email are shown on this page and in the site footer.",
            "We provide travel advice, trip coordination and driver-assisted charter services. We do not provide self-drive rental, professional rescue or medical diagnosis."
          ]
        },
        {
          heading: "2. Service qualification statement",
          paragraphs: [
            "The charter services we offer are provided by organisations holding lawful operating qualifications. We require partners to hold applicable business licences, travel-agency business licences, road-transport operating licences, vehicle operating certificates and driver qualifications, and we verify them before cooperation.",
            "The actual carrier, vehicle and driver are stated in the booking confirmation. Clients may request verification of relevant certificates and insurance documents before signing."
          ]
        },
        {
          heading: "3. Insurance statement",
          paragraphs: [
            "We require partner transport providers to maintain comprehensive insurance required by current national and local rules, including compulsory motor-vehicle accident liability insurance, commercial third-party liability insurance, passenger liability insurance or carrier liability insurance; where travel-agency liability applies, travel-agency liability insurance is arranged as required.",
            "The specific coverage, limits, exclusions and claims are subject to the policy, contract and confirmation. Insurance does not replace personal travel insurance, outdoor insurance or medical judgment."
          ]
        },
        {
          heading: "4. Service boundaries",
          paragraphs: [
            "The vehicle provides transport on the confirmed route and does not act as a trip leader, mountain guide, rescue service or medical provider. Passengers must follow safety instructions and must not ask the driver to overload, speed, enter prohibited areas or violate road rules.",
            "Weather, roads, scenic areas and traffic control may change the itinerary; we will assist with reasonable adjustments."
          ]
        },
        {
          heading: "5. Complaints and disputes",
          paragraphs: [
            "If you have a service concern, first provide the order number, date, fees and facts by phone or email. We will check them against the confirmation and the service performed.",
            "Disputes should first be discussed; otherwise they are governed by the laws of the People's Republic of China and the competent court."
          ]
        },
        {
          heading: "6. IP and external links",
          paragraphs: [
            "Site text, diagrams, layout and brand marks are protected by law. They may not be copied, adapted or used commercially without written permission.",
            "External links are for verification convenience and do not constitute a guarantee of third-party content."
          ]
        },
        {
          heading: "7. Contact",
          paragraphs: [contactEn]
        }
      ]
    }
  },

  insurance: {
    zh: {
      title: "服务资质与保险说明",
      description: "了解 ZJK Outdoor Transit 如何核验包车合作机构的营业执照与运营资质，以及车辆保险、承运人责任险、旅行社责任险和理赔协助说明。",
      updated,
      intro: "本页说明我们如何核验包车合作机构的资质与保险。具体承运方、车辆、保单和保额以订单确认信息和实际凭证为准。",
      sections: [
        {
          heading: "1. 合作机构资质",
          paragraphs: [
            "我们提供的包车服务均由具备合法经营资质的机构提供。合作前，我们要求核验营业执照、适用经营许可证、车辆营运证、车辆行驶证和司机从业资格等文件。",
            "不同服务类型适用的证件不同。若客户需要，我们可在签约前提供相应证照的核验信息。"
          ]
        },
        {
          heading: "2. 车辆保险",
          paragraphs: [
            "合作车辆应按国家要求投保机动车交通事故责任强制保险，并根据车辆和运营类型配置商业第三者责任险、车上人员责任险或承运人责任险。",
            "保险范围、保额、免赔额和除外责任以保单为准。车辆保险不等于个人意外险或户外保险。"
          ]
        },
        {
          heading: "3. 旅行社责任保险",
          paragraphs: [
            "涉及旅行社责任的服务，按适用法规和业务类型配置旅行社责任保险。具体责任范围、限额和理赔条件以保单和合同为准。",
            "旅行社责任保险不自动覆盖游客自身疾病、个人冒险行为或未申报活动。"
          ]
        },
        {
          heading: "4. 核验与记录",
          paragraphs: [
            "我们建议客户在签约前核对承运机构名称、车辆信息、保险有效期和司机身份。订单确认单应载明实际承运方和主要保险信息。",
            "如发现证件或保单过期，应立即停止使用并要求更换。"
          ]
        },
        {
          heading: "5. 理赔与协助",
          paragraphs: [
            "发生事故或损失时，应优先报警、救治和联系保险公司，并保留现场、医疗和费用凭证。我们会协助沟通，但不代替保险公司定损或司法认定。",
            "保险不覆盖所有损失；超出保险范围的部分按法律和合同处理。"
          ]
        },
        {
          heading: "6. 联系",
          paragraphs: [contactZh]
        }
      ]
    },
    en: {
      title: "Qualifications and Insurance",
      description: "Partner qualifications, vehicle insurance, carrier and travel-agency liability, verification and claims assistance for ZJK Outdoor Transit charters.",
      updated,
      intro: "This page explains how we verify the qualifications and insurance of charter partners. The actual carrier, vehicle, policy and limits are stated in the booking confirmation and documents.",
      sections: [
        {
          heading: "1. Partner qualifications",
          paragraphs: [
            "The charter services we offer are provided by organisations with lawful operating qualifications. Before cooperation, we require verification of business licences, applicable operating permits, vehicle operating certificates, vehicle registration and driver qualifications.",
            "Different service types require different documents. If requested, we can provide verification information before signing."
          ]
        },
        {
          heading: "2. Vehicle insurance",
          paragraphs: [
            "Partner vehicles should carry compulsory motor-vehicle accident liability insurance required by national rules, and commercial third-party liability, passenger liability or carrier liability insurance appropriate to the vehicle and operation.",
            "Coverage, limits, deductibles and exclusions are subject to the policy. Vehicle insurance is not personal accident insurance or outdoor insurance."
          ]
        },
        {
          heading: "3. Travel-agency liability insurance",
          paragraphs: [
            "Where travel-agency liability applies, travel-agency liability insurance is arranged under applicable rules and business type. The scope, limit and claims are subject to the policy and contract.",
            "Travel-agency liability insurance does not automatically cover a traveller's own illness, personal risk-taking or undeclared activities."
          ]
        },
        {
          heading: "4. Verification and records",
          paragraphs: [
            "We recommend checking the carrier name, vehicle, insurance validity and driver identity before signing. The confirmation should state the actual carrier and key insurance information.",
            "If a certificate or policy is expired, service should stop and a replacement should be required."
          ]
        },
        {
          heading: "5. Claims and assistance",
          paragraphs: [
            "After an accident or loss, contact the police, medical services and insurer first, and keep on-site, medical and expense records. We will assist with communication but do not replace the insurer's assessment or a judicial finding.",
            "Insurance does not cover every loss; amounts outside cover are handled under law and contract."
          ]
        },
        {
          heading: "6. Contact",
          paragraphs: [contactEn]
        }
      ]
    }
  }
};
