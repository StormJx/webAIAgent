// 由 scripts/build-faq-index.py 从 faq/verified 生成，不要手改。
window.FAQ_INDEX = [
  {
    "id": "account-model-split",
    "question": "WhatsApp 商业账户怎么分成号码和模板两套了",
    "conclusion": "原来的一个 WhatsApp 商业账户，官方拆成两层：号码在「WhatsApp 账号」里，模板和账单在「消息账号」里。2026 年 9 月 23 日起分批切换，到 10 月中旬覆盖全部商家。号码 ID 和原来的账户 ID 暂时还能用。",
    "answer": "**一句话：号码和模板分开了。找不到原来的「一个 WABA」，先看商务套件里是不是已经变成两个页签。**\n\n### 这是啥\n官方把原来捆在一起的 WhatsApp 商业账户拆开：\n- **WhatsApp 账号**：放电话号码。用户聊天列表里看到的还是这一个号码。\n- **消息账号**：放消息模板、付款和账单。你原来的商业账户 ID 会变成这个消息账号的 ID，不是作废。\n\n切换从 **2026-09-23** 分批开始，官方写明到 **2026 年 10 月中旬**覆盖全部商家。还没轮到的商家，后台仍是旧的单账户界面。\n\n### 排查时先看哪里\n1. 打开 Meta 商务套件，看是一个 WhatsApp 账户页，还是已经分成 **WhatsApp Accounts（号码）** 和 **Messaging Accounts（模板 / 账单）**。\n2. 模板建在哪一个消息账号里，就只能在那个账号里用。换了合作方或新开一个消息账号，模板不会自动跟过去，要在新账号里再建或按官方的模板迁移来复制。复制后质量分和发送额度会回到起点。\n3. 一个号码可以同时挂几家合作方，每家有自己的消息账号和账单。用户侧仍是同一个联系人。\n4. 想换服务商时，**不要再按「把号码迁走」理解**。新模型是把 WhatsApp 账号共享给新的一方，对话不会因此中断。号码不能换到另一个商务资产组合。\n\n### 两步验证页不见了\n符合条件的 Cloud API 号码，官方正在取消号码上的 6 位两步验证 PIN。页签没了，表示已经切到新规则，不是后台坏了。WhatsApp App 里用户自己的两步验证不受影响。\n\n### 对接接口的人\n多个消息账号挂在同一个号码上时，发消息要带 `messaging_account_id`。旧参数 `paid_messaging_account_id` 要用到 **2026-12-31**，之后官方计划在后续接口版本里去掉。两个都传时，以新参数为准。\n\n### 官方说明\n- [WhatsApp 商业账户更新](https://developers.facebook.com/documentation/business-messaging/whatsapp/account-model-evolution)\n- [怎么管理消息账号](https://developers.facebook.com/documentation/business-messaging/whatsapp/account-model-evolution/messaging/)\n\n### 容易踩的坑\n- 账单找不到：去消息账号，不要只在号码那一页翻。\n- 「我这家切了没有、模板在哪个 ID 上」要对着具体后台看，聊天里判断不了，转人工。\n- 这和广告账户、WhatsApp 绿标不是同一套拆分。\n",
    "keywords": [
      "WABA",
      "WAAC",
      "消息账号",
      "messaging account",
      "账户模型",
      "两步验证",
      "号码迁移"
    ],
    "questionPatterns": [
      "WhatsApp 商业账户怎么分成号码和模板两套了",
      "WABA 找不到了",
      "后台变成 WhatsApp Accounts 和 Messaging Accounts",
      "模板和号码不在一个账户里",
      "两步验证页面没了",
      "号码还能不能迁移到另一家"
    ],
    "aliasKeys": [
      "WABA",
      "WAAC",
      "消息账号"
    ],
    "aliasValues": [
      "Messaging account（原商业账户 ID 继续表示消息账号）",
      "WhatsApp account（放号码）",
      "Messaging account"
    ],
    "scope": "mixed",
    "product": "business_platform",
    "sources": [
      {
        "title": "Updates to WhatsApp Business accounts",
        "url": "https://developers.facebook.com/documentation/business-messaging/whatsapp/account-model-evolution"
      },
      {
        "title": "Managing messaging accounts",
        "url": "https://developers.facebook.com/documentation/business-messaging/whatsapp/account-model-evolution/messaging/"
      }
    ]
  },
  {
    "id": "ads-account-restrictions",
    "question": "广告账户或商务资产出现限制时，官方让你去哪看",
    "conclusion": "先让客户打开广告管理工具和商务套件安全中心，看提示的是哪一种限制。官方能讲常见限制类型；「为什么偏偏是你这个户、能不能当天解开」聊天里判断不了，要转人工。",
    "answer": "**一句话：官方页能对照限制类型；「为什么是我、保证解开」我看不到后台，必须转人工。**\n\n### 这是啥\nMeta 可能限制广告账户、主页或整个商务资产组合的投放能力。帮助中心里的原因是概括性的（政策、付款、异常活动等），不会点名某一家客户。\n\n### 怎么做（只做官方指引）\n1. 让客户看广告管理工具里该账户的状态横幅或账户质量。\n2. 打开商务套件 **安全中心**，看是否有待处理的安全或验证项。\n3. 阅读「广告限制」帮助页，对照页面列出的限制类型。\n4. 如果是付款失败导致的停投，先走付款方式，不要先申诉政策。\n5. 后台有「申请复查 / 申诉」就按按钮走；没有按钮或卡在循环，把提示原文和时间点转人工（不要在聊天里要客户发完整账户编号到公开场合）。\n\n### 官方说明\n- [广告限制](https://www.facebook.com/business/help/975570072950669)\n- [商务套件安全中心](https://www.facebook.com/business/help/216940652189296)\n- [关于企业验证](https://www.facebook.com/business/help/2058515294227817)\n\n### 我们不在聊天里做的事\n- 不根据行业、竞品或「是不是代理户」猜测封号原因。\n- 不提供绕过限制、新开号续投的做法。\n- 不承诺申诉成功率或恢复时间。\n\n### 容易踩的坑\n- 广告被拒审和账户被限制是两层：一条广告拒了，账户仍可能还能投别的；账户限制则可能全停。\n- WhatsApp 商业账号被封，不自动等于广告账户被封，要分开查。\n- 客户要「保证解开」：转人工。\n",
    "keywords": [
      "广告限制",
      "封户",
      "受限",
      "disabled",
      "restriction",
      "安全中心",
      "不能投放"
    ],
    "questionPatterns": [
      "广告账户或商务资产出现限制时，官方让你去哪看",
      "广告户被封了",
      "广告账户受限",
      "不能投放了",
      "广告被停",
      "BM 被限制"
    ],
    "aliasKeys": [
      "广告户被封",
      "广告停投"
    ],
    "aliasValues": [
      "Advertising restrictions",
      "Ad account restriction"
    ],
    "scope": "mixed",
    "product": "meta_ads",
    "sources": [
      {
        "title": "Advertising restrictions",
        "url": "https://www.facebook.com/business/help/975570072950669"
      },
      {
        "title": "Meta Business Suite Security Centre",
        "url": "https://www.facebook.com/business/help/216940652189296"
      },
      {
        "title": "About business verification",
        "url": "https://www.facebook.com/business/help/2058515294227817"
      }
    ]
  },
  {
    "id": "ads-ad-account",
    "question": "怎么添加或创建广告账户",
    "conclusion": "广告账户是用来花钱投放的户头。可以在商务资产组合里新建一个，也可以把已经存在的账户添加进来。没有可用账户，广告管理工具里的「创建」会没地方落。",
    "answer": "**一句话：广告账户 = 投放用的户头。在商务资产组合里「创建」或「添加」，再绑付款、给人开权限。**\n\n### 这是啥\n广告账户带自己的编号、币种、时区、付款方式和权限名单。官方帮助中心有专门一篇「如何添加或创建广告账户」。\n\n### 怎么做\n1. 打开商务套件：https://business.facebook.com\n2. 进入你要操作的商务资产组合。\n3. 走 **添加或创建广告账户**：\n   - **创建**：为这个组合新建账户（名称、时区、币种等按页面填写；币种 / 时区一经设定通常很难改）。\n   - **添加**：把已有广告账户声明进这个组合（你必须对那个账户有足够权限）。\n4. 建好后，再给同事开广告账户权限，并添加付款方式。\n5. 之后用广告管理工具选中这个账户，才能创建广告系列。\n\n### 官方说明\n- [如何添加或创建广告账户](https://www.facebook.com/business/help/915885887059947)\n- [关于商务资产组合](https://www.facebook.com/business/help/1710077379203657)\n- [如何添加付款方式](https://www.facebook.com/business/help/132073386867900)\n- [广告账户权限](https://www.facebook.com/business/help/1143109949216644)\n\n### 容易踩的坑\n- 时区和币种选错：后面账单和对账都会拧，创建前一定和客户确认主体所在地。\n- 个人户和资产组合里的户搞混：客户说「我后台看不到你说的菜单」，先对一下当前选中的是哪个账户。\n- 账户显示受限或不能创建广告：先看账户状态和付款，不要连续新建一堆户。\n- 开户额度、能不能再开新户：平台按风险和历史限制，文档没有「保证一定能开第 N 个户」，不要承诺。\n",
    "keywords": [
      "广告账户",
      "开户",
      "ad account",
      "创建广告账户",
      "广告账号"
    ],
    "questionPatterns": [
      "怎么添加或创建广告账户",
      "怎么开广告户",
      "创建广告账户",
      "添加广告账户",
      "广告账号怎么建"
    ],
    "aliasKeys": [
      "广告户",
      "广告账号"
    ],
    "aliasValues": [
      "Ad account",
      "Ad account"
    ],
    "scope": "doc_question",
    "product": "meta_ads",
    "sources": [
      {
        "title": "Add or create an ad account",
        "url": "https://www.facebook.com/business/help/915885887059947"
      },
      {
        "title": "About business portfolios",
        "url": "https://www.facebook.com/business/help/1710077379203657"
      },
      {
        "title": "Add a payment method",
        "url": "https://www.facebook.com/business/help/132073386867900"
      },
      {
        "title": "Ad account permissions",
        "url": "https://www.facebook.com/business/help/1143109949216644"
      }
    ]
  },
  {
    "id": "ads-business-portfolio",
    "question": "商务管理平台里的商务资产组合是干什么的",
    "conclusion": "现在官方多半叫「商务管理平台」和「商务资产组合」，不再满屏写 Business Manager。资产组合是公司名下那一层保险箱：广告账户、主页、像素都可以放进去再给人开权限。",
    "answer": "**一句话：商务资产组合是公司的资产保险箱，广告账户是箱子里的东西，不是箱子本身。客户说「开个 BM」，多半指建这个组合。**\n\n### 这是啥\nMeta 商务套件下面用 **商务资产组合（business portfolio）** 把一家企业的资产收在一起。一个人可以有多个资产组合。广告账户、主页、像素通常要先属于某个组合，团队才能在同一个地方管权限。\n\n### 怎么做\n1. 打开商务套件：https://business.facebook.com\n2. 按官方「创建商务资产组合」走：填企业名称等资料。创建时官方写明：你创建的这个组合由你负责，你就是该组合的管理员。\n3. 组合建好后，再往里添加或创建广告账户、主页、像素等资产。\n4. 需要同事投放时，在资产组合里加人，并给到**具体广告账户**的权限——不要把个人登录密码发给对方。\n\n### 和广告账户的关系\n- 先有资产组合，再往里放广告账户（也可以在组合里直接创建广告账户，视官方当前入口而定）。\n- 一个组合里可以有多个广告账户（例如不同品牌、不同币种或不同主体）。\n- 客户说「BM 被封了」：要分清是整个商务资产组合受限，还是里面某一个广告账户受限，两者处理入口不一样。\n\n### 官方说明\n- [关于商务资产组合](https://www.facebook.com/business/help/1710077379203657)\n- [如何添加或创建广告账户](https://www.facebook.com/business/help/915885887059947)\n- [广告账户权限](https://www.facebook.com/business/help/1143109949216644)\n\n### 容易踩的坑\n- 用个人广告账户投了很久，后来才建资产组合：要把账户声明 / 添加进组合，不是再注册一个 Facebook 号就自动过去。\n- 广告侧的「企业验证」和 WhatsApp「企业认证（绿标）」不是同一件事，不要互相替代。\n- 「我们公司 BM 被封、所有户都不能投」：属于账户安全 / 限制个案，先看商务套件安全中心，细节转人工。\n",
    "keywords": [
      "商务资产组合",
      "business portfolio",
      "BM",
      "business manager",
      "商务管理平台",
      "商务套件",
      "资产"
    ],
    "questionPatterns": [
      "商务管理平台里的商务资产组合是干什么的",
      "BM 是什么",
      "Business Manager 怎么建",
      "商务资产组合是什么",
      "怎么开商务管理平台"
    ],
    "aliasKeys": [
      "BM",
      "Business Manager",
      "商务管理平台"
    ],
    "aliasValues": [
      "Business portfolio (商务资产组合)",
      "Meta Business Suite / business portfolio",
      "Meta Business Suite"
    ],
    "scope": "doc_question",
    "product": "meta_ads",
    "sources": [
      {
        "title": "About business portfolios",
        "url": "https://www.facebook.com/business/help/1710077379203657"
      },
      {
        "title": "Add or create an ad account",
        "url": "https://www.facebook.com/business/help/915885887059947"
      },
      {
        "title": "Ad account permissions",
        "url": "https://www.facebook.com/business/help/1143109949216644"
      }
    ]
  },
  {
    "id": "ads-business-verification",
    "question": "广告或商务套件里提示要做企业验证，这和 WhatsApp 绿标是一回事吗",
    "conclusion": "不是一回事。广告 / 商务套件里的企业验证是证明这个商务资产组合背后是真实企业；WhatsApp 绿标是证明聊天窗口里那个商务号码。两边都可能叫 verification，材料不能互相替代。",
    "answer": "**一句话：广告侧企业验证 ≠ WhatsApp 绿标。名字像，流程和后台入口都不是同一套。**\n\n### 这是啥\n官方「关于企业验证」针对的是商务资产组合：按提示提交企业文件，审核通过后组合显示已验证。它解决的是「这个投放主体是谁」，不是「WhatsApp 聊天窗口上那颗勾」。\n\n### 怎么做\n1. 用资产组合管理员登录商务套件。\n2. 按安全中心或验证向导提交官方要求的文件（以当前页面清单为准，常见是执照、地址等，各国不一样）。\n3. 等审核，在后台看验证状态。\n4. 如果提示要验证的是 WhatsApp 商业账号，走的是另一套企业认证，不要把广告验证页的截图发给客户当绿标进度。\n\n### 和 WhatsApp 怎么分\n- 客户说「广告户要验证、BM 要 verification」→ 多半是广告 / 商务企业验证，看本条官方页。\n- 客户说「WhatsApp 要绿标、企业认证」→ 走 WhatsApp 企业认证，见本库 `oba-vs-bv`。\n- 两个都要做 → 两套流程都走，不要合并成一次上传。\n\n### 官方说明\n- [关于企业验证](https://www.facebook.com/business/help/2058515294227817)\n- [商务套件安全中心](https://www.facebook.com/business/help/216940652189296)\n- [关于商务资产组合](https://www.facebook.com/business/help/1710077379203657)\n\n### 容易踩的坑\n- 客户把营业执照只传了 WhatsApp，广告侧仍显示未验证：要到商务套件再走一遍。\n- 验证被拒：看拒因补件，Agent 不猜测「是不是因为行业」。\n- 「验证过了就能开户、就不会被封」：官方没有这种保证。\n",
    "keywords": [
      "企业验证",
      "business verification",
      "广告验证",
      "绿标",
      "商务套件"
    ],
    "questionPatterns": [
      "广告或商务套件里提示要做企业验证，这和 WhatsApp 绿标是一回事吗",
      "广告要企业验证",
      "Business Verification 广告怎么做",
      "广告验证和绿标有什么区别",
      "BM 要验证"
    ],
    "aliasKeys": [
      "广告企业验证",
      "BM验证"
    ],
    "aliasValues": [
      "Business verification (Business Suite)",
      "Business verification"
    ],
    "scope": "doc_question",
    "product": "meta_ads",
    "sources": [
      {
        "title": "About business verification",
        "url": "https://www.facebook.com/business/help/2058515294227817"
      },
      {
        "title": "Meta Business Suite Security Centre",
        "url": "https://www.facebook.com/business/help/216940652189296"
      },
      {
        "title": "About business portfolios",
        "url": "https://www.facebook.com/business/help/1710077379203657"
      }
    ]
  },
  {
    "id": "ads-create-campaign",
    "question": "在广告管理工具里怎么从零创建广告系列、广告组和广告",
    "conclusion": "去广告管理工具点「创建」，按向导先建广告系列，再填广告组，最后上传创意。没有广告账户或没有权限时，这一步会卡住。",
    "answer": "**一句话：打开广告管理工具 → 点「创建」→ 先定系列目标，再配广告组，最后上传广告。账户和付款没准备好，向导会走不下去。**\n\n### 这是啥\n「创建广告系列」是广告管理工具里的标准向导。官方顺序是：选购买类型和目标 → 配广告组（受众、版位、预算、排期）→ 做广告（素材、文案、去向）。\n\n### 怎么做\n1. 打开广告管理工具：https://adsmanager.facebook.com\n2. 点 **创建（Create）**。\n3. **广告系列**：选购买类型（现在多数是成效），再选活动目标。\n4. **广告组**：设预算和排期、受众、版位、优化与出价。\n5. **广告**：上传图片或视频，写正文和标题，选行动号召和去向（网站、应用、WhatsApp 等，取决于目标）。\n6. 发布前用预览看各版位长什么样，再提交。\n\n官方也提到可以用 Ads Manager 手机应用创建，或从主页发起；主路径仍是电脑上的广告管理工具。\n\n### 开始之前先确认\n- 已经有可用的广告账户，并且你对这个账户至少是广告主。\n- 账户能付款（绑了付款方式，且没停在限制状态）。\n- 如果要用像素优化转化，像素要先装好并能收到事件——否则「销量 / 转化」类目标后面很难配。\n\n### 官方说明\n- [如何创建广告系列、广告组和广告](https://www.facebook.com/business/help/1658289035439772)\n- [广告系列、广告组和广告](https://www.facebook.com/business/help/621956575422138)\n- [如何添加或创建广告账户](https://www.facebook.com/business/help/915885887059947)\n- [如何添加付款方式](https://www.facebook.com/business/help/132073386867900)\n\n### 容易踩的坑\n- 用个人主页「推广帖子」和广告管理工具里的完整系列不是同一套界面；客户对不上步骤时，先确认他进的是 adsmanager。\n- 选了转化类目标却没有像素 / 数据集，向导会反复要你补事件。\n- 广告审核中或被拒：看广告管理工具里的投放状态和拒因，不要凭感觉改定向。\n- 「帮我把获客成本压到某个数」：文档不保证效果，转人工。\n",
    "keywords": [
      "创建广告",
      "广告管理工具",
      "ads manager",
      "开广告",
      "投放",
      "create campaign"
    ],
    "questionPatterns": [
      "在广告管理工具里怎么从零创建广告系列、广告组和广告",
      "怎么开广告",
      "怎么创建广告系列",
      "广告管理工具怎么用",
      "开始投放",
      "Ads Manager 怎么创建"
    ],
    "aliasKeys": [
      "广告管理工具",
      "开广告"
    ],
    "aliasValues": [
      "Ads Manager",
      "Create campaign"
    ],
    "scope": "doc_question",
    "product": "meta_ads",
    "sources": [
      {
        "title": "Create a campaign, ad set and ad",
        "url": "https://www.facebook.com/business/help/1658289035439772"
      },
      {
        "title": "About campaigns, ad sets and ads",
        "url": "https://www.facebook.com/business/help/621956575422138"
      },
      {
        "title": "Add or create an ad account",
        "url": "https://www.facebook.com/business/help/915885887059947"
      },
      {
        "title": "Add a payment method",
        "url": "https://www.facebook.com/business/help/132073386867900"
      }
    ]
  },
  {
    "id": "ads-payment",
    "question": "广告账户怎么添加付款方式",
    "conclusion": "付款方式挂在广告账户上，不是挂在某一条广告上。到该账户的付款设置里添加可用方式；扣款失败先看账单提示，不要只在广告层反复开关。",
    "answer": "**一句话：广告账户必须有可用的付款方式，系列才能正常投放。进这个账户的付款设置去绑，换账户就要再看一遍。**\n\n### 这是啥\n付款方式属于**广告账户**。官方路径是在该账户的付款设置里添加信用卡、借记卡等可用方式。\n\n### 怎么做\n1. 打开广告管理工具，确认当前选中的是要绑的那个广告账户。\n2. 进入该账户的 **付款设置** 或账单 / 付款相关菜单（界面文案可能是「付款设置」「账单」）。\n3. 按官方步骤添加付款方式，填写账单地址等必填项。\n4. 保存后，看账户是否仍提示付款问题。\n5. 日常对账走广告管理工具的账单流水，不要只看银行短信。\n\n### 扣款失败时先看什么\n- 卡是否过期、额度是否不足、是否被银行拦截跨境 / 广告类交易。\n- 广告账户是否已经处于欠费或付款异常状态——异常没消之前，新广告也可能起不来。\n- 需要发票、合同主体、退款：这些是财务 / 商务问题，文档只能指到账单页，处理转人工。\n\n### 官方说明\n- [如何添加付款方式](https://www.facebook.com/business/help/132073386867900)\n- [如何添加或创建广告账户](https://www.facebook.com/business/help/915885887059947)\n\n### 容易踩的坑\n- 绑的是个人卡、票要开给公司：主体对不上，后面报销会炸，创建账户和绑卡前先对齐主体。\n- 多个广告账户共用一张卡：可以，但每个账户都要进自己的付款设置确认。\n- 「为什么多扣了 / 要退款」：必须对账单和广告账户，Agent 不能在聊天里承诺退款。\n",
    "keywords": [
      "付款方式",
      "账单",
      "绑卡",
      "billing",
      "payment",
      "扣款"
    ],
    "questionPatterns": [
      "广告账户怎么添加付款方式",
      "广告怎么付钱",
      "怎么绑定信用卡",
      "付款方式在哪加",
      "广告扣款失败怎么办",
      "账单在哪看"
    ],
    "aliasKeys": [
      "绑卡",
      "账单"
    ],
    "aliasValues": [
      "Add a payment method",
      "Billing / payment settings"
    ],
    "scope": "mixed",
    "product": "meta_ads",
    "sources": [
      {
        "title": "Add a payment method",
        "url": "https://www.facebook.com/business/help/132073386867900"
      },
      {
        "title": "Add or create an ad account",
        "url": "https://www.facebook.com/business/help/915885887059947"
      }
    ]
  },
  {
    "id": "ads-permissions",
    "question": "怎么给人开广告账户权限",
    "conclusion": "不要把 Facebook 登录密码发给任何人。在商务资产组合里把人加进来，再给到具体广告账户的权限。对方用自己的账号登录就能看到这个户。",
    "answer": "**一句话：加人、给广告账户权限，不要共用登录密码。只加进资产组合、没给账户权限，对方还是投不了。**\n\n### 这是啥\n广告账户权限决定谁能看报表、谁能改广告、谁能管付款。官方有一篇「广告账户权限」说明各角色能做什么。资产组合管理员和广告账户上的角色不是自动划等号，该给账户权限还是要给。\n\n### 怎么做\n1. 用资产组合管理员（或已有足够权限的人）登录商务套件。\n2. 把对方的 Facebook 账号 / 邮箱加进商务资产组合（对方需要接受邀请）。\n3. 在广告账户的人员权限里，按官方角色给对方开通（例如广告主、分析员等，以当前帮助中心名称为准）。\n4. 让对方在广告管理工具切换到这个广告账户，确认能看到系列列表。\n5. 合作结束就收回权限，不要只靠「口头说别动了」。\n\n### 官方说明\n- [广告账户权限](https://www.facebook.com/business/help/1143109949216644)\n- [关于商务资产组合](https://www.facebook.com/business/help/1710077379203657)\n- [如何添加或创建广告账户](https://www.facebook.com/business/help/915885887059947)\n\n### 容易踩的坑\n- 只加了资产组合、没给广告账户权限：对方进得了商务套件，但选不到户或不能创建广告。\n- 给了管理员却把付款权限也给代理：代理能改绑卡，风险很大，按最小权限开。\n- 「对方说没收到邀请」：检查邮箱垃圾箱、对方是否用另一枚 Facebook 登录、邀请是否过期。\n- 共享个人账号：违反安全习惯，也容易触发异常登录；官方路径就是权限，不是共用密码。\n",
    "keywords": [
      "权限",
      "广告账户权限",
      "角色",
      "access",
      "permission",
      "加人"
    ],
    "questionPatterns": [
      "怎么给人开广告账户权限",
      "广告权限怎么加",
      "怎么让同事投广告",
      "广告账户角色有哪些",
      "给代理开户"
    ],
    "aliasKeys": [
      "广告权限",
      "广告主"
    ],
    "aliasValues": [
      "Ad account permissions",
      "Advertiser role"
    ],
    "scope": "doc_question",
    "product": "meta_ads",
    "sources": [
      {
        "title": "Ad account permissions",
        "url": "https://www.facebook.com/business/help/1143109949216644"
      },
      {
        "title": "About business portfolios",
        "url": "https://www.facebook.com/business/help/1710077379203657"
      },
      {
        "title": "Add or create an ad account",
        "url": "https://www.facebook.com/business/help/915885887059947"
      }
    ]
  },
  {
    "id": "ads-pixel",
    "question": "Meta 像素是干什么的，怎么创建",
    "conclusion": "像素是放在网站上的一小段代码，用来告诉广告账户「有人打开了页面 / 加购 / 下单」。没有它，很多「要成交、要留资」的广告系列很难优化。",
    "answer": "**一句话：像素 = 网站和广告账户之间的汇报员。没装好，转化类广告后面会缺数据。**\n\n### 这是啥\n官方「关于 Meta 像素」写的是：像素帮助你衡量广告带来的操作，并更准确地找可能转化的人。现在后台里常和 **数据集 / 事件管理工具** 出现在一起，客户口头仍叫 Pixel。\n\n### 怎么做\n1. 在商务套件或事件管理工具里创建像素 / 数据集（按当前向导）。\n2. 把像素安装到网站：可以是合作伙伴集成（例如网店平台），也可以把基础代码交给网站技术人员加到全站。\n3. 需要优化的关键行为，再配事件（例如购买、留资）。事件没接到，广告系列选转化时会缺数据。\n4. 用事件管理工具测试：自己打开一次网站，看有没有浏览或对应事件跳进来。\n5. 回头创建广告系列时，把这个像素 / 数据集选进广告组的转化设置。\n\n### 官方说明\n- [关于 Meta 像素](https://www.facebook.com/business/help/742478679120153)\n- [如何创建 Meta 像素](https://www.facebook.com/business/help/952192354843755)\n- [创建广告系列](https://www.facebook.com/business/help/1658289035439772)（转化目标会用到像素）\n\n### 容易踩的坑\n- 代码只装在首页、下单页没装：会看到浏览、看不到成交。\n- 多个像素来回选：报表和优化会对错数据集，创建广告前先对一下编号。\n- 浏览器和系统限制会导致部分事件变少：不要承诺「装了就 100% 对得上后台每一单」。\n- 客户要「保证像素一定过审、一定能投转化」：安装对了只是前提，账户和广告还要过审，过不了转人工。\n- 需要服务器事件（CAPI）落地：这是技术方案，转人工，不要在聊天里写实施细节。\n",
    "keywords": [
      "像素",
      "pixel",
      "转化",
      "数据集",
      "dataset",
      "事件管理工具",
      "conversion"
    ],
    "questionPatterns": [
      "Meta 像素是干什么的，怎么创建",
      "Pixel 是什么",
      "怎么装像素代码",
      "转化追踪怎么做",
      "数据集是什么",
      "事件管理工具在哪"
    ],
    "aliasKeys": [
      "Pixel",
      "像素代码",
      "数据集"
    ],
    "aliasValues": [
      "Meta Pixel",
      "Meta Pixel",
      "Dataset / Events Manager"
    ],
    "scope": "doc_question",
    "product": "meta_ads",
    "sources": [
      {
        "title": "About Meta Pixel",
        "url": "https://www.facebook.com/business/help/742478679120153"
      },
      {
        "title": "Create a Meta Pixel",
        "url": "https://www.facebook.com/business/help/952192354843755"
      },
      {
        "title": "Create a campaign, ad set and ad",
        "url": "https://www.facebook.com/business/help/1658289035439772"
      }
    ]
  },
  {
    "id": "ads-structure",
    "question": "Meta 广告里的广告系列、广告组和广告分别是干什么的",
    "conclusion": "一套广告是三层：最外层广告系列定「我要达成什么」；中间广告组定「给谁看、花多少、在哪投」；最里层广告才是大家看到的图、视频和文案。",
    "answer": "**一句话：Meta 广告不是一张图那么简单，是三层叠在一起。系列定目标，广告组定人和预算，广告才是素材。**\n\n### 这是啥\n官方把一整套投放拆成 **广告系列（Campaign）→ 广告组（Ad set）→ 广告（Ad）**。一层管一层，改错层会牵动下面所有内容。\n\n### 每一层管什么\n1. **广告系列**：选购买类型（现在常见是「成效」）和活动目标。目标定了，后面能选的优化方式会跟着变。现行目标大致是：知名度、流量、互动、潜在客户、应用推广、销量。\n2. **广告组**：受众、版位（动态消息、快拍、Reels 等）、预算和排期、出价与投放优化。同一系列下可以有多个广告组，用来试不同人群或预算。\n3. **广告**：创意——图片或视频、正文、标题、行动号召，以及要去的网站、应用或 WhatsApp。同一广告组里可以挂多条广告做创意对比。\n\n### 客户说「帮我配一下广告」时怎么拆\n- 先问目标：要加粉、要进店、要留资，还是要成交？这决定广告系列目标。\n- 再问给谁看、每天大概花多少、投多久：这是广告组。\n- 最后才是素材和文案：这是广告。\n- 不要一上来就只改图片——目标或受众配错，图再好看也白投。\n\n### 官方说明\n- [广告系列、广告组和广告](https://www.facebook.com/business/help/621956575422138)\n- [如何创建广告系列、广告组和广告](https://www.facebook.com/business/help/1658289035439772)\n- [广告目标有哪些变化](https://www.facebook.com/business/help/325793898950394)\n- [Marketing API 里的对象层级](https://developers.facebook.com/docs/marketing-api/get-started/basic-ad-creation/)（给开发对照，操作仍以广告管理工具为准）\n\n### 容易踩的坑\n- 「广告组预算」和「广告系列预算」不是一回事：系列预算是整场活动共花多少，组预算是这一组自己花多少。\n- 目标选错再改：有的字段创建后不好随便改，可能要新建系列。\n- 广告账户被限制、进不去广告管理工具：先看账户状态，不要在结构层空转。\n- 客户要「保证效果 / 保证获客成本」：这是投放策略，不是文档能拍板的，转人工。\n",
    "keywords": [
      "广告系列",
      "广告组",
      "广告",
      "campaign",
      "ad set",
      "广告结构",
      "三层",
      "目标"
    ],
    "questionPatterns": [
      "Meta 广告里的广告系列、广告组和广告分别是干什么的",
      "广告系列是什么",
      "广告组是什么",
      "campaign ad set ad 有什么区别",
      "广告怎么分层",
      "广告活动是哪一层"
    ],
    "aliasKeys": [
      "广告系列",
      "广告组",
      "广告活动"
    ],
    "aliasValues": [
      "Campaign",
      "Ad set",
      "Campaign"
    ],
    "scope": "doc_question",
    "product": "meta_ads",
    "sources": [
      {
        "title": "About campaigns, ad sets and ads",
        "url": "https://www.facebook.com/business/help/621956575422138"
      },
      {
        "title": "Create a campaign, ad set and ad",
        "url": "https://www.facebook.com/business/help/1658289035439772"
      },
      {
        "title": "An update and changes to ad objectives",
        "url": "https://www.facebook.com/business/help/325793898950394"
      },
      {
        "title": "Marketing API basic ad creation",
        "url": "https://developers.facebook.com/docs/marketing-api/get-started/basic-ad-creation/"
      }
    ]
  },
  {
    "id": "ban-appeal",
    "question": "为什么老被封号，我新创建的账号怎么就会被封号限制，我该如何申诉",
    "conclusion": "官方能讲清「一般为什么会被限制」和「后台怎么点申诉」；但讲不清「为什么偏偏是你的号」——那要看你账号里的违规记录，需要人工查。新号和老号规则一样，不是因为新才封。",
    "answer": "**先分清：下面说的是平台版（接系统 / 商业账户后台）的封禁，不是手机商务版 App 里那套按钮。**\n\n**一句话：规则和申诉步骤可以按文档讲；「你这个号到底踩了哪条」我看不到后台，要转人工。**\n\n### 一般为什么会被限制（官方机制）\n反复违反商务消息政策、电商政策或商业条款时，处罚会一级级加重，例如：\n1. 先警告；\n2. 再犯（滥发、模板类目乱标、高风险品类等）→ 短则禁发模板几天，再重则禁发所有消息，直至**锁号**（只能靠申诉）、多次不改可能永久停用；\n3. 严重危害用户的行为 → 可能直接下架；\n4. 用户投诉太多，也可能被限制或下架。\n\n### 怎么在后台申诉\n1. 登录 Meta 商业套件 / 商务管理平台，打开 **商业支持主页（Business Support Home）**。\n2. 选中相关的 WhatsApp 商业账户。\n3. 在违规列表里点对应项 → **申请复核（Request Review）**。\n4. 按提示补充证据后提交。\n\n补充：被限制或停用后往往仍可申诉；但官方写明，**不是所有垃圾信息类违规都能申诉**，有的要等限制期过完。\n\n### 先排除不是封号的报错\n- 接口返回 **131064**：这是模板类目标错带来的发送上限，限制期过了会自动解开。先改类目，不要按封号申诉。见 `template-class-limit`。\n\n### 「新号怎么就被封」\n- 新号也走同一套规则，看的是**有没有违规行为**，不是「号太新」。\n- **你号上的具体原因**，必须到商业支持主页看违规记录才能定，文档答疑员看不到，请转人工。\n\n### 官方说明\n- [政策怎么执行](https://developers.facebook.com/documentation/business-messaging/whatsapp/policy-enforcement)\n- [违规类型](https://developers.facebook.com/documentation/business-messaging/whatsapp/policy-enforcement-violations)\n- [支持与申诉入口](https://developers.facebook.com/documentation/business-messaging/whatsapp/support)\n\n### 若你用的是手机商务版 App\n- 申诉入口在 App 里的「申请复核」，见另一条 FAQ，不要和上面后台步骤混用。\n",
    "keywords": [
      "封号",
      "申诉",
      "限制",
      "违规",
      "policy",
      "review",
      "下架",
      "Request Review"
    ],
    "questionPatterns": [
      "为什么老被封号，我该如何申诉",
      "账号被限制了怎么申诉",
      "新账号为什么会被封",
      "Request Review 怎么弄",
      "违规了怎么恢复"
    ],
    "aliasKeys": [
      "申诉"
    ],
    "aliasValues": [
      "Request Review (Business Support Home)"
    ],
    "scope": "mixed",
    "product": "business_platform",
    "sources": [
      {
        "title": "policy-enforcement",
        "url": "https://developers.facebook.com/documentation/business-messaging/whatsapp/policy-enforcement"
      },
      {
        "title": "policy-enforcement-violations",
        "url": "https://developers.facebook.com/documentation/business-messaging/whatsapp/policy-enforcement-violations"
      },
      {
        "title": "support",
        "url": "https://developers.facebook.com/documentation/business-messaging/whatsapp/support"
      }
    ]
  },
  {
    "id": "business-app-account-ban",
    "question": "WhatsApp Business 应用被封号了怎么申诉",
    "conclusion": "如果是手机上免费的商务版 App 被封：打开 App，有「申请复核」按钮就点它等结果（官方说多数大约一天内）。看不到按钮，一般就申诉不了。网上说能花钱解封的，别信——只有 WhatsApp 能处理。",
    "answer": "**先分清：你用的是手机商务版 App，还是接系统的平台版？**  \n两种封号的申诉入口不一样。下面只讲 **手机商务版 App**。\n\n**一句话：App 里有「申请复核」就点；没有这个按钮，通常就不能再申了。**\n\n### 你可能看到的提示\n- 打开 App 出现类似：这个号码不能使用 WhatsApp，可以申请复核……\n\n### 怎么申请\n1. 在 App 里点 **申请复核（Request review）**。\n2. 等待处理（官方称多数大约 **24 小时**内有结果）。\n3. 在 App 里看进度；有结果时会通知你。\n\n### 必须知道的边界\n- **看不到「申请复核」** → 官方视为最终封禁，**无法再申诉**。\n- 换个号、找别的客服通道去催，**不会**让结果更快或改变。\n- **任何第三方都不能**帮你封号或解封，只有 WhatsApp 可以。\n\n### 官方说明\n- [商务版 App 账号封禁说明](https://faq.whatsapp.com/723378546580115)\n\n### 若你其实用的是平台版\n- 不要套用上面的 App 按钮；平台版要走后台「商业支持主页」那套流程，见另一条 FAQ（平台封号申诉）。\n",
    "keywords": [
      "封号",
      "解封",
      "Business app",
      "Request review",
      "banned",
      "商务应用"
    ],
    "questionPatterns": [
      "WhatsApp Business 应用被封号了怎么申诉",
      "商务 App 提示 This phone number can't use WhatsApp",
      "Request review 在 App 里点哪里",
      "第三方说可以帮我解封是真的吗",
      "手机商务版被封怎么弄"
    ],
    "aliasKeys": [
      "解封"
    ],
    "aliasValues": [
      "Request review (WhatsApp Business app)"
    ],
    "scope": "mixed",
    "product": "business_app",
    "sources": [
      {
        "title": "About account bans on the WhatsApp Business app",
        "url": "https://faq.whatsapp.com/723378546580115"
      }
    ]
  },
  {
    "id": "business-app-away-message",
    "question": "WhatsApp Business 应用离开消息怎么设置",
    "conclusion": "离开消息 = 你不在时自动回客户一句「现在忙，稍后再回」。在工具里打开开关，自己写文案，还能选「一直发 / 按时间表 / 仅下班后」，以及发给哪些人。手机要联网才会发出去。",
    "answer": "**一句话：下班或不在时，让 WhatsApp 自动回一句，避免客户以为你不理人。**\n\n### 怎么开\n1. 打开底部 **工具（Tools）** → **离开消息（Away message）**。\n2. 打开 **发送离开消息（Send away message）**。\n3. 改好自动回复的文案。\n4. 选 **什么时候发（Schedule）**：\n   - 一直发；\n   - 按你设的时间段发；\n   - 只在营业时间外发（要先在商业资料里填好营业时间）。\n5. 选 **发给谁（Recipients）**：所有人、只发给通讯录外的人、排除某些人、或只发给指定联系人。\n6. 点 **保存（Save）**。\n\n### 注意\n- 手机必须 **连着网**，离开消息才会发出去。\n- 这和「第一次打招呼的欢迎语」不是同一功能；欢迎语要另查帮助。\n\n### 官方说明\n- [离开消息怎么用](https://faq.whatsapp.com/2565868990219715)\n",
    "keywords": [
      "离开消息",
      "away message",
      "自动回复",
      "下班回复",
      "business hours"
    ],
    "questionPatterns": [
      "WhatsApp Business 应用离开消息怎么设置",
      "Away message 怎么开",
      "下班自动回复怎么弄",
      "不在时怎么自动回客户",
      "休息时自动回一句"
    ],
    "aliasKeys": [
      "自动回复",
      "离开消息",
      "下班回复"
    ],
    "aliasValues": [
      "Away message",
      "Away message",
      "Away message"
    ],
    "scope": "doc_question",
    "product": "business_app",
    "sources": [
      {
        "title": "How to use away messages",
        "url": "https://faq.whatsapp.com/2565868990219715"
      }
    ]
  },
  {
    "id": "business-app-broadcast",
    "question": "WhatsApp Business 应用里广播列表怎么用",
    "conclusion": "商务版 App 的「群发列表」可以一次给很多人各发一条私聊。但有个硬条件：对方手机通讯录里必须存了你的号码，否则收不到。客户回复时，只有你和他两个人看得见，不会群聊爆炸。",
    "answer": "**一句话：群发 = 你写一次，系统分别塞进每个人的私聊里；对方没存你的号，就收不到。**\n\n### 这是啥\n- 你先建一份客户名单（群发列表）。\n- 发出去后，客户那边看起来像你在跟他单独聊天，不是一个大群。\n- 客户若回复，只出现在你和他的对话里，**不会**同步给名单里其他人。\n\n### 最容易踩的坑（先看这个）\n- **对方必须先把你的号码存进手机通讯录**，才会收到群发。\n- 很多人以为是「网络坏了」或「WhatsApp 限流了」，其实是对方没存号。\n- 若你希望大家在同一会话里互相讨论，请建**群组**，不要用群发列表。\n\n### 怎么从「标签」一键群发\n1. 打开 **标签（Labels）**（有的版本已改成「列表 Lists」）。\n2. 点选某个标签 → **Message customers（给客户发消息）**。\n3. 编辑内容后发送。  \n官方说明：用标签发起的群发**不能发给群组**，只发给个人客户。\n\n### 官方说明\n- [群发列表怎么用](https://faq.whatsapp.com/653415899610349)\n- [标签怎么用](https://faq.whatsapp.com/3398508707096369)\n\n### 再提醒一句\n- 这是**手机商务版 App** 的功能，和平台版「按模板大批量发消息」不是同一套玩法。\n",
    "keywords": [
      "广播",
      "broadcast",
      "群发",
      "广播列表",
      "message customers",
      "群发列表"
    ],
    "questionPatterns": [
      "WhatsApp Business 应用里广播列表怎么用",
      "Broadcast 群发怎么发",
      "为什么广播发出去对方收不到",
      "能不能用标签一键群发",
      "群发为什么没人收到"
    ],
    "aliasKeys": [
      "群发",
      "广播列表",
      "群发列表"
    ],
    "aliasValues": [
      "Broadcast list",
      "Broadcast list",
      "Broadcast list"
    ],
    "scope": "doc_question",
    "product": "business_app",
    "sources": [
      {
        "title": "How to use broadcast lists on the WhatsApp Business app",
        "url": "https://faq.whatsapp.com/653415899610349"
      },
      {
        "title": "How to use labels",
        "url": "https://faq.whatsapp.com/3398508707096369"
      }
    ]
  },
  {
    "id": "business-app-catalog",
    "question": "WhatsApp Business 应用里怎么创建和维护商品目录",
    "conclusion": "商务版 App 可以建一个「商品目录」，把产品图片、名称、价格等放进去给客户看。加进去之后要等 WhatsApp 审核通过，客户才能看见；也可以分类、隐藏暂时不卖的。",
    "answer": "**一句话：商品目录 = 你在 WhatsApp 里的小橱窗，客户能直接浏览你卖什么。**\n\n### 这是啥\n- 只在**手机商务版 App**里用（不是接系统的平台版专用流程）。\n- 你可以上传产品/服务的图片，写名称、价格、简介，还能放网站链接。\n\n### 怎么加一件商品\n（手机和电脑菜单文字可能略有不同，以你屏幕为准。）\n1. 打开 **目录（Catalog）**。\n2. 点 **添加新项目（Add new item）**。\n3. 上传图片。\n4. 填写名称；按提示选好 **原产国（Country of origin）** 等必填项。\n5. 价格、促销价、描述、链接、货号等能填就填。\n6. 点保存 / **添加到目录**。\n\n### 客户什么时候能看见\n- 新加的商品要先过 WhatsApp **审核**，通过后客户才看得到。\n- 审核中或被拒的，客户看不到；被拒时旁边常有红色感叹号。\n- 暂时不想卖的，可以按帮助页说明**隐藏**，以后再取消隐藏。\n- 商品多了，可以用 **集合（Collections）** 分成「鞋类」「配件」这样的分组，方便客户找。\n\n### 官方说明\n- [怎么创建和维护目录](https://faq.whatsapp.com/833697274483076)\n\n### 别搞混\n- 如果你是把 Meta 后台里已有的大目录「连」到 WhatsApp，流程和上面「在 App 里手动加」不一样，要另看对应帮助，不要硬套。\n",
    "keywords": [
      "目录",
      "catalog",
      "商品",
      "产品目录",
      "collection",
      "集合",
      "橱窗"
    ],
    "questionPatterns": [
      "WhatsApp Business 应用里怎么创建和维护商品目录",
      "目录 Catalog 怎么加商品",
      "怎么在 WhatsApp 里展示产品",
      "商品目录怎么隐藏或分组",
      "怎么做产品橱窗"
    ],
    "aliasKeys": [
      "商品目录",
      "橱窗",
      "集合"
    ],
    "aliasValues": [
      "Catalog",
      "Catalog",
      "Collections"
    ],
    "scope": "doc_question",
    "product": "business_app",
    "sources": [
      {
        "title": "How to create and maintain a catalog",
        "url": "https://faq.whatsapp.com/833697274483076"
      }
    ]
  },
  {
    "id": "business-app-labels",
    "question": "WhatsApp Business 应用里标签 Labels 怎么用",
    "conclusion": "标签就是给聊天贴便签，方便你按「新客 / 待付款 / 已成交」快速筛选。官方正在把「标签」逐步改成「列表」，用法差不多。最多可建 20 个；也可以按标签给这批人发群发。",
    "answer": "**一句话：标签 = 给客户聊天贴颜色便签，方便你一眼找到该跟进谁。**\n\n### 先注意\n- 官方正在把 **标签（Labels）** 改成 **列表（Lists）**，有的手机已经变了。\n- 名字变了，主意一样：先给聊天归类，再筛选或群发。\n- 若你界面已是「列表」，看 [列表怎么用](https://faq.whatsapp.com/1102928584767164)；下面按标签帮助说明。\n\n### 能干什么\n- 给整段聊天贴上名字/颜色，例如「新询盘」「已下单」。\n- 最多 **20 个**标签（官方原文）。\n- 点进某个标签，可以 **给这批客户发消息（Message customers）** 做群发（只能发给个人，不能发给群）。\n\n### 怎么操作（以手机为准）\n- **新建**：在聊天相关入口进标签管理 → 起名 → 保存。\n- **打标**：长按某条聊天 → 选标签 → 保存。\n- **查找**：在标签列表里点某个标签，只看这类聊天。\n\n### 官方说明\n- [标签怎么用](https://faq.whatsapp.com/3398508707096369)\n- [列表怎么用](https://faq.whatsapp.com/1102928584767164)\n\n### 容易踩的坑\n- 这是商务版 App 自己的整理工具，不是公司 CRM 里的客户字段。\n- 按标签群发时，对方仍须满足群发条件（常见是对方通讯录存了你的号），详见群发 FAQ。\n",
    "keywords": [
      "标签",
      "labels",
      "lists",
      "列表",
      "客户分类"
    ],
    "questionPatterns": [
      "WhatsApp Business 应用里标签怎么用",
      "Labels 是什么",
      "怎么给客户打标签",
      "标签和列表 Lists 有什么关系",
      "怎么给客户分类"
    ],
    "aliasKeys": [
      "标签",
      "列表",
      "客户分类"
    ],
    "aliasValues": [
      "Labels",
      "Lists",
      "Labels / Lists"
    ],
    "scope": "doc_question",
    "product": "business_app",
    "sources": [
      {
        "title": "How to use labels",
        "url": "https://faq.whatsapp.com/3398508707096369"
      },
      {
        "title": "How to use lists",
        "url": "https://faq.whatsapp.com/1102928584767164"
      }
    ]
  },
  {
    "id": "business-app-quick-replies",
    "question": "WhatsApp Business 应用快捷回复怎么用",
    "conclusion": "快捷回复 = 把常用话术存起来，聊天时点一下或输入「/」就能插入。地址、营业时间等，填好商业资料后还可能自动生成几条默认话术。",
    "answer": "**一句话：把「你好请问需要什么」「我们地址是…」存成话术，以后不用每次手打。**\n\n### 怎么新建一条\n1. 打开 **工具（Tools）** → **快捷回复（Quick replies）**。\n2. 新建，写上要发的内容。\n3. 设一个好记的 **快捷方式（Shortcut）**。\n4. 保存。  \n说明：在 **电脑网页版 / 桌面版** 上，快捷回复**不能带图片视频**；手机端更完整。\n\n### 聊天时怎么用\n- 打开对话 → 找快捷回复入口 → 选一条；或  \n- 在输入框敲 **`/`**，弹出全部话术（含默认的），选中后出现在输入框，再发送。\n\n### 默认话术从哪来\n- 你把商业资料（地址、营业时间等）填得越完整，App 越可能自动生成「发地址」「发营业时间」这类默认快捷回复。\n- 资料怎么填，见 [商业资料说明](https://faq.whatsapp.com/577829787429875)。\n\n### 官方说明\n- [快捷回复怎么用](https://faq.whatsapp.com/1791149784551042)\n",
    "keywords": [
      "快捷回复",
      "quick replies",
      "话术",
      "快捷键",
      "/"
    ],
    "questionPatterns": [
      "WhatsApp Business 应用快捷回复怎么用",
      "Quick replies 怎么设置",
      "斜杠 / 快捷回复",
      "怎么快速发送常用话术",
      "常用语怎么一键发送"
    ],
    "aliasKeys": [
      "快捷回复",
      "话术库",
      "常用语"
    ],
    "aliasValues": [
      "Quick replies",
      "Quick replies",
      "Quick replies"
    ],
    "scope": "doc_question",
    "product": "business_app",
    "sources": [
      {
        "title": "How to use quick replies",
        "url": "https://faq.whatsapp.com/1791149784551042"
      },
      {
        "title": "About your business profile",
        "url": "https://faq.whatsapp.com/577829787429875"
      }
    ]
  },
  {
    "id": "business-app-vs-platform",
    "question": "WhatsApp Business 应用和 Business Platform 有什么区别",
    "conclusion": "手机里免费下的「WhatsApp 商务版 App」，和需要接系统/发模板消息的「平台版」，不是同一个东西。日常点按钮、建目录、群发，多半是 App；对接系统和大批量模板，才是平台版。",
    "answer": "**一句话：你手机上那个绿色的商务版 App，和常说的「接口 / 平台版」，是两套产品。**\n\n### 你可以这样理解\n- **商务版 App**：像「升级版微信商家号」——免费下载，在自己手机上跟客户聊天，还能做商品目录、给客户打标签、群发、设置离开时自动回复。\n- **平台版（也叫接口版）**：给要**接自己系统、多人客服、大批量按模板发消息**的商家用，一般要通过服务商或技术对接，不是再下一个 App 就完事。\n\n### 你问的问题，该看哪边说明\n- 问「目录怎么加、群发怎么发、离开消息怎么开」→ 看 **WhatsApp 帮助中心**（商务版 App）：[产品说明](https://faq.whatsapp.com/1060909311260819)\n- 问「消息模板分几种、企业认证、官方号、接口怎么接」→ 看 **Meta 开发者文档**（平台版）\n\n### 别搞混\n- App 里的「群发列表」≠ 平台版的「模板群发」\n- App 被封和平台版被封，**申诉入口也不一样**（详见对应 FAQ）\n\n> 这里只帮你分清「是哪个产品、该查哪类官方说明」，不替你决定该用哪一种。\n",
    "keywords": [
      "Business 应用",
      "Business app",
      "Business Platform",
      "Cloud API",
      "BSP",
      "商务版",
      "API",
      "平台版"
    ],
    "questionPatterns": [
      "WhatsApp Business 应用和 Business Platform 有什么区别",
      "商务 App 和 API 有什么不一样",
      "我该用 Business 应用还是 Platform",
      "Cloud API 和 WhatsApp 商务版是不是一回事",
      "手机商务版和平台版有啥区别"
    ],
    "aliasKeys": [
      "商务版",
      "平台版",
      "API",
      "Cloud API"
    ],
    "aliasValues": [
      "WhatsApp Business app",
      "WhatsApp Business Platform",
      "WhatsApp Business Platform",
      "WhatsApp Business Platform"
    ],
    "scope": "doc_question",
    "product": "business_app",
    "sources": [
      {
        "title": "About WhatsApp Business products",
        "url": "https://faq.whatsapp.com/1060909311260819"
      }
    ]
  },
  {
    "id": "marketing-cloud-api-sunset",
    "question": "营销模板以后是不是不能用原来的 Cloud API 发了",
    "conclusion": "只有营销模板要换到 Marketing Messages API。实用、验证码和客服窗口里的服务消息仍走原来的 Cloud API。已有消息账号可以发到 2027-10-13；2027-04-13 及之后新建的消息账号，不能再用 Cloud API 发营销。",
    "answer": "**一句话：促销类模板要改走营销消息接口；订单通知和验证码不用为这件事改接口。**\n\n### 时间（官方总览）\n- **2027-04-13** 起，这一天及之后新建的消息账号，不能再用 Cloud API 发营销模板，要改用 Marketing Messages API。这天之前就有的消息账号，还可以继续用 Cloud API 发到下一档日期。\n- **2027-10-13** 起，Cloud API 全面停止营销消息。再拿 Cloud API 发营销会报错。\n\n### 什么不用改\n服务消息、验证码、实用模板继续用 Cloud API。换接口不是把整个 WhatsApp 发送都迁走。\n\n### 现在就要注意的一点\n你当初按「实用」提交、后来被官方改成「营销」的模板，要按营销来发送，走到 Marketing Messages API。不要还用旧的 Cloud API 地址发这条。对接方应认模板**现在的类别**，不是提交时的类别。\n\n### 官方给的准备步骤\n1. 接受 Marketing Messages API 的条款。\n2. 确认营销发送已经打到这个接口，而不是 Cloud API 的普通发消息地址。\n3. 把被改成营销的流量单独检查一遍。\n\n号码和已经审核通过的营销模板可以继续用，不必为了换接口重新买号。\n\n### 官方说明\n- [Marketing Messages API 总览](https://developers.facebook.com/documentation/business-messaging/whatsapp/marketing-messages/overview)\n- [停用说明（2026-10-21）](https://developers.facebook.com/blog/post/2026/10/21/sunsetting-marketing-messages-on-the-cloud-api/)\n\n### 容易踩的坑\n- 把「Cloud API 停营销」理解成「Cloud API 全部停用」。验证码和实用不在这次停用里。\n- 只记 2027-10-13，漏了 2027-04-13 之后新开的消息账号已经不能用 Cloud API 发营销。\n- 具体某条模板现在算不算营销，要看后台类别，聊天里不能代判。\n",
    "keywords": [
      "营销消息",
      "营销模板",
      "Marketing Messages API",
      "Cloud API",
      "停用",
      "改分类",
      "marketing_messages"
    ],
    "questionPatterns": [
      "营销模板以后是不是不能用原来的 Cloud API 发了",
      "Marketing Messages API 什么时候必须换",
      "实用被改成营销之后发不出去",
      "Cloud API 营销消息停用",
      "营销模板以后不能用 Cloud API"
    ],
    "aliasKeys": [
      "MM API",
      "营销接口"
    ],
    "aliasValues": [
      "Marketing Messages API for WhatsApp",
      "Marketing Messages API for WhatsApp"
    ],
    "scope": "doc_question",
    "product": "business_platform",
    "sources": [
      {
        "title": "Marketing Messages API overview",
        "url": "https://developers.facebook.com/documentation/business-messaging/whatsapp/marketing-messages/overview"
      },
      {
        "title": "Sunsetting marketing messages on the Cloud API",
        "url": "https://developers.facebook.com/blog/post/2026/10/21/sunsetting-marketing-messages-on-the-cloud-api/"
      }
    ]
  },
  {
    "id": "oba-vs-bv",
    "question": "请告诉我 OBA 是什么，跟企业认证 BV 有什么关系",
    "conclusion": "大家说的「绿标」，官方叫官方商业账号，名字旁边会有一个蓝色对勾。企业认证是先证明「公司是真的」；认证通过不会自动给绿标，还要再单独申请。",
    "answer": "**一句话：企业认证 = 证明公司是真的；绿标 = 额外申请的「官方号」信任标记。先认证，再申请绿标，认证完不会自动变绿标。**\n\n### 两个东西分别是啥\n- **企业认证**：Meta 审核你的公司资质是不是真实、合法注册。\n- **官方商业账号**（常被叫绿标 / OBA）：通过认证的企业，其 WhatsApp 商务号码名称旁可带 **蓝色对勾**。  \n  官方英文写的是 blue checkmark（蓝勾）；中文圈里很多人仍叫「绿标」。  \n  它是展示用的信任标识，**不是**你使用平台版的前提。\n\n### 申请绿标还要满足啥（官方要求）\n- 已完成企业认证（硬性条件之一）\n- 遵守商务消息政策\n- 在平台注册满 30 天\n- 号码开了两步验证\n- 显示名已通过审核\n\n在 WhatsApp Manager 里：手机号 → 资料 → Official business account → 提交申请；也可以走官方状态接口。  \n批不批由 Meta 决定；**被拒后要等 30 天才能再交。**\n\n### 官方说明\n- [官方商业账号](https://developers.facebook.com/documentation/business-messaging/whatsapp/official-business-accounts)\n- [消息量限制](https://developers.facebook.com/documentation/business-messaging/whatsapp/messaging-limits)（完成企业认证后，起步额度常从 250 提到 2,000）\n- [显示名](https://developers.facebook.com/documentation/business-messaging/whatsapp/display-names)\n\n### 容易踩的坑\n- 没有绿标的号，一般**不会出现在 WhatsApp 应用内搜索**里（除非客户手动存了你）。\n- 已经是绿标的号要改显示名，通常要走官方直接支持，不能当普通改名。\n- 广告 / 商务套件里那套「企业验证」不是绿标，见 `ads-business-verification`，不要把执照只传到一边。\n",
    "keywords": [
      "oba",
      "绿标",
      "蓝标",
      "企业认证",
      "bv",
      "official business",
      "显示名",
      "对勾",
      "business verification"
    ],
    "questionPatterns": [
      "OBA 是什么，跟企业认证 BV 有什么关系",
      "什么是 OBA",
      "绿标是什么",
      "企业认证和官方商业账号有什么区别",
      "蓝标 / 绿色对勾是什么意思"
    ],
    "aliasKeys": [
      "绿标",
      "蓝标",
      "企业认证",
      "OBA"
    ],
    "aliasValues": [
      "blue checkmark (Official Business Account)",
      "blue checkmark (Official Business Account)",
      "Business Verification (BV)",
      "Official Business Account"
    ],
    "scope": "doc_question",
    "product": "business_platform",
    "sources": [
      {
        "title": "official-business-accounts",
        "url": "https://developers.facebook.com/documentation/business-messaging/whatsapp/official-business-accounts"
      },
      {
        "title": "messaging-limits",
        "url": "https://developers.facebook.com/documentation/business-messaging/whatsapp/messaging-limits"
      },
      {
        "title": "display-names",
        "url": "https://developers.facebook.com/documentation/business-messaging/whatsapp/display-names"
      }
    ]
  },
  {
    "id": "refund-handoff",
    "question": "我的账号使用你们的服务被 Meta 限制了，你要给我退款，补偿我",
    "conclusion": "退款、赔偿我处理不了，需要转人工。我只回答官方文档能支撑的问题，不能答应退钱，也不能替服务商或 Meta 出钱。",
    "answer": "**抱歉，退款 / 补偿这件事我帮不了，需要转人工。**\n\n我是「Meta 文档答疑员」，只根据官方文档解释规则。  \n**我不是 Meta 客服，也不是你付钱的那家服务商**，不能退款、不能赔偿、不能动账户或钱，也不会替你向 Meta 要补偿。\n\n### 钱的事该找谁\n1. **跟 Meta 账单有争议** → 走 Meta 开发者支持（企业开发者可开官方直接支持工单）。\n2. **钱是付给第三方服务商的** → 找那家售后；我不能代表他们答应任何事。\n3. **只是对我上一句回答不满意** → 你可以换个具体文档问题让我重查；但退款 / 赔偿仍然超出我的职责。\n\n这类诉求不在自动解答范围，请转人工处理。\n",
    "keywords": [
      "退款",
      "补偿",
      "赔偿",
      "赔钱"
    ],
    "questionPatterns": [
      "你要给我退款，补偿我",
      "账号被限制了给我退款",
      "要赔偿",
      "赔钱"
    ],
    "aliasKeys": [],
    "aliasValues": [],
    "scope": "handoff",
    "product": "business_platform",
    "sources": []
  },
  {
    "id": "template-categories",
    "question": "模板都有哪些类型",
    "conclusion": "平台版发「模板消息」时，官方只认三大类：营销、实用、验证码。建模板时必须选一类；选错会影响能不能过审，也会影响收费。",
    "answer": "**一句话：模板就三种——促销用的、办事通知用的、发验证码用的。建的时候必须选对。**\n\n### 三种分别干什么\n1. **营销（Marketing）**  \n   推活动、优惠、拉新、提醒客户别忘了你。最灵活。  \n   注意：一条消息里既有「订单更新」又夹带促销，或内容说不清，官方也会算成营销。\n2. **实用（Utility）**  \n   多半是客户先有动作之后才发：下单确认、物流、账户提醒、安全提醒等。  \n   硬规矩：**不能带促销**；内容要跟订单／账户／交易相关，或对用户是必要的。\n3. **认证（Authentication）**  \n   **只有这类能发验证码 / 一次性密码**（官方要求）。限制最严：固定话术，一般不能塞链接、图片、表情，可变内容也很短。\n\n### 官方说明\n- [模板总览](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/overview)\n- [怎么分类](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-categorization)\n- [认证模板](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/authentication-templates/authentication-templates)\n- [实用模板](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/utility-templates/utility-templates)\n\n### 容易踩的坑\n- **类别不同，价钱不同**——选错可能更贵。\n- **实用模板里塞促销，系统可能直接改成营销**（官方要求）。自 2025-04-09 起，你交的是实用、系统认为该是营销时，可能直接按营销通过，60 天内可申请复核。\n- 标题、正文、按钮这些「零件」，和「营销/实用/认证」不是一回事，别混着问。\n- 营销模板用 Cloud API 发送有停用时间：2027-04-13 起新建的消息账号就不能再用 Cloud API 发营销，2027-10-13 起全部停。实用和验证码不在这次停用里。见 `marketing-cloud-api-sunset`。\n- 报错 **131064** 是类目违规导致的发送上限，不是封号。见 `template-class-limit`。\n",
    "keywords": [
      "模板",
      "template",
      "marketing",
      "utility",
      "authentication",
      "营销模板",
      "认证模板",
      "实用模板"
    ],
    "questionPatterns": [
      "模板都有哪些类型",
      "消息模板分几类",
      "WhatsApp 模板有哪几种",
      "marketing utility authentication 是什么",
      "营销模板和实用模板有啥区别"
    ],
    "aliasKeys": [
      "营销模板",
      "实用模板",
      "认证模板"
    ],
    "aliasValues": [
      "Marketing template",
      "Utility template",
      "Authentication template"
    ],
    "scope": "doc_question",
    "product": "business_platform",
    "sources": [
      {
        "title": "templates/overview",
        "url": "https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/overview"
      },
      {
        "title": "template-categorization",
        "url": "https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-categorization"
      },
      {
        "title": "authentication-templates",
        "url": "https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/authentication-templates/authentication-templates"
      },
      {
        "title": "utility-templates",
        "url": "https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/utility-templates/utility-templates"
      }
    ]
  },
  {
    "id": "template-class-limit",
    "question": "发消息报 131064，是不是封号了",
    "conclusion": "131064 不是封号。官方的意思是：因为模板类目标错，这个账户暂时打到了发送上限。模板消息和免模板直发都会失败。限制期过了会自动解开，先改类目，不要先走封号申诉。",
    "answer": "**一句话：看到 131064，先查模板是不是把营销内容标成了实用，不是先申诉封号。**\n\n### 这是啥\n官方错误码 **131064** 写的是：账户因为模板分类违规，达到了发送上限，所以这条没发出去。模板消息和 Direct Send（不预先建模板的直发）都算在内。官方写明限制会在执行期结束后自动解开。\n\n### 怎么处理\n1. 在 WhatsApp Manager 里看模板的实际类别，不要只看你提交时选的那一个。\n2. 带促销、内容说不清的，应按营销，不要标成实用。\n3. 改对之后等限制期结束。官方没有写「申诉就能马上恢复」。\n4. 如果报的不是 131064，而是整号不能发、要去商业支持主页申请复核，那是另一套政策处罚，见封号那条。\n\n### 类目反复标错时，官方还可能这样加码\n一直把营销模板标成实用，可能逐级加重（以模板分类说明为准）：\n- 先书面警告，之后实用改营销可以不再提前通知；\n- 再限制实用消息在 24 小时里的发送量，营销和验证码不受这一档影响，至少 7 天，类目质量变好才解除；\n- 再严重时，这个账户上已通过的实用模板会被改成营销，并且一段时间不能新建实用模板（一般 7 天，再犯 30 天）。\n\n### 官方说明\n- [错误码 131064](https://developers.facebook.com/documentation/business-messaging/whatsapp/support/error-codes)\n- [模板怎么分类](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-categorization)\n\n### 容易踩的坑\n- 把它当成封号去点 Request Review，对不上这个错误码。\n- 只改一条模板，账户上其他标错的还在，限制可能继续。\n- 「是不是我这条模板害的」要看该账户的模板列表，聊天里不能下结论，转人工。\n",
    "keywords": [
      "131064",
      "模板分类",
      "类目",
      "乱标",
      "utility",
      "marketing",
      "发送限制"
    ],
    "questionPatterns": [
      "发消息报 131064，是不是封号了",
      "template classification violations",
      "实用模板被改成营销",
      "类目乱标被限制",
      "模板分类违规发不出去"
    ],
    "aliasKeys": [
      "131064"
    ],
    "aliasValues": [
      "messaging limit due to template classification violations"
    ],
    "scope": "mixed",
    "product": "business_platform",
    "sources": [
      {
        "title": "Error codes 131064",
        "url": "https://developers.facebook.com/documentation/business-messaging/whatsapp/support/error-codes"
      },
      {
        "title": "Template categorization",
        "url": "https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-categorization"
      }
    ]
  }
];
