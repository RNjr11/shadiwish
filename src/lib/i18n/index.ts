export type Language = "en" | "hi" | "bn";

export interface Translations {
  // Navigation & Common
  app_name: string;
  login: string;
  logout: string;
  dashboard: string;
  view_public_card: string;
  share_card: string;
  explore_demo_card: string;
  copied: string;
  copy: string;
  cancel: string;
  save_changes: string;
  settings: string;
  loading: string;
  shower_flowers: string;

  // Home Page
  hero_title_1: string;
  hero_title_highlight: string;
  hero_subtitle: string;
  hero_explore_demo: string;
  hero_create_card: string;
  feature_1_title: string;
  feature_1_desc: string;
  feature_2_title: string;
  feature_2_desc: string;
  feature_3_title: string;
  feature_3_desc: string;
  theme_banner_title: string;
  theme_banner_subtitle: string;
  theme_click_to_preview: string;
  preview_theme: string;
  footer_text: string;

  // Themes
  theme_royal_maroon: string;
  theme_royal_maroon_desc: string;
  theme_jaipur_rose: string;
  theme_jaipur_rose_desc: string;
  theme_emerald_peacock: string;
  theme_emerald_peacock_desc: string;

  // Login Page
  couple_portal: string;
  sign_in_tab: string;
  sign_up_tab: string;
  sign_in_subtitle: string;
  sign_up_subtitle: string;
  continue_google: string;
  continue_facebook: string;
  quick_test_notice: string;
  demo_login_rohan_priya: string;
  back_to_home: string;

  // Dashboard Page
  wedding_dashboard: string;
  approved_shagun_received: string;
  direct_to_upi: string;
  pending_shagun_approvals: string;
  awaiting_review: string;
  click_to_approve: string;
  milestones_wishes: string;
  locked_with_active: string;
  new_gifts_banner: string;
  review_approve_now: string;
  your_wedding_milestones: string;
  milestones_subtitle: string;
  add_milestone: string;
  no_milestones: string;
  no_milestones_hint: string;
  category: string;
  locked: string;
  locked_tooltip: string;
  approved: string;
  pending: string;
  no_card_title: string;
  no_card_subtitle: string;
  create_card_now: string;

  // Onboarding / Settings
  create_your_card: string;
  onboarding_subtitle: string;
  partner1_name: string;
  partner2_name: string;
  wedding_date: string;
  public_url_slug: string;
  receiving_upi: string;
  upi_zero_fee_note: string;
  select_theme: string;
  couple_photo: string;
  upload_photo: string;
  uploading: string;
  venue: string;
  welcome_message: string;
  publish_card_button: string;
  back_to_dashboard: string;

  // Card View (Guest Experience)
  wedding_wishlist_card: string;
  direct_couple_upi: string;
  zero_platform_fee: string;
  our_wedding_wishlist: string;
  wishlist_guest_subtitle: string;
  gift_shagun_upi: string;
  collected: string;
  to_go: string;
  fulfilled: string;
  blessing_wall: string;
  blessing_wall_subtitle: string;
  no_blessings_yet: string;
  no_blessings_hint: string;
  blessed_with_shagun: string;

  // Gift & UPI Modal
  blessing_shagun_gift: string;
  guest_name_label: string;
  guest_name_placeholder: string;
  whatsapp_phone_label: string;
  shagun_amount_label: string;
  your_blessing_label: string;
  your_blessing_placeholder: string;
  continue_to_payment: string;
  amount_to_transfer: string;
  pay_via_upi_app: string;
  pay_mobile_hint: string;
  scan_qr_hint: string;
  i_have_paid: string;
  back: string;
  confirm_payment_title: string;
  confirm_payment_desc: string;
  utr_label: string;
  payment_screenshot_label: string;
  submit_blessing: string;
  submitting_blessing: string;
  thank_you_title: string;
  thank_you_recorded: string;
  thank_you_hint: string;
  back_to_card: string;

  // Approval Modal & Thank You
  pending_approvals_title: string;
  all_caught_up: string;
  view_screenshot: string;
  reject: string;
  approve_thank: string;
  approval_success_title: string;
  say_thanks_to: string;
  personalized_thanks: string;
  send_thanks_whatsapp: string;
  copy_thanks: string;
  copied_thanks: string;
  skip_now: string;
}

export const translations: Record<Language, Translations> = {
  en: {
    // Navigation
    app_name: "ShadiWish",
    login: "Login",
    logout: "Logout",
    dashboard: "Dashboard",
    view_public_card: "View Public Card",
    share_card: "Share Card",
    explore_demo_card: "Explore Demo Card",
    copied: "Copied!",
    copy: "Copy",
    cancel: "Cancel",
    save_changes: "Save Changes",
    settings: "Settings",
    loading: "Loading...",
    shower_flowers: "Shower Flowers 🌸",

    // Home Page
    hero_title_1: "Modern Indian Wedding",
    hero_title_highlight: "Wishlist & Shagun Card",
    hero_subtitle:
      "Elevate your wedding celebration with a digital wishlist. Enable loved ones worldwide to gift towards your dream milestones with instant zero-commission UPI transfers.",
    hero_explore_demo: "Experience Demo Card",
    hero_create_card: "Create Your Card",
    feature_1_title: "Dream Milestones",
    feature_1_desc:
      "Add wishes for Honeymoon Flights, Espresso Machines, or Home Living. Pre-populated wedding presets make setup effortless.",
    feature_2_title: "Zero-Fee Direct UPI",
    feature_2_desc:
      "Guests tap to launch GPay, PhonePe, or Paytm on mobile, or scan dynamic QR on desktop. 100% of the shagun goes straight to your bank.",
    feature_3_title: "Blessing Wall & Thanks",
    feature_3_desc:
      "Approve gifts, proudly showcase guest blessings on your public wall, and send instant 1-click WhatsApp Thank-You notes.",
    theme_banner_title: "Royal Wedding Themes",
    theme_banner_subtitle:
      "Click any theme below to preview its colors, royal ornaments, and ambient styling in real-time.",
    theme_click_to_preview: "Click a theme to preview its colors:",
    preview_theme: "Live Theme Preview",
    footer_text: "ShadiWish • Made with love for Weddings",

    // Themes
    theme_royal_maroon: "Royal Maroon & Gold",
    theme_royal_maroon_desc:
      "Deep regal vermilion and crimson with opulent antique gold borders and traditional mandalas.",
    theme_jaipur_rose: "Jaipur Rose & Peach",
    theme_jaipur_rose_desc:
      "Vibrant blush rose and peach silk with delicate floral jali motifs and warm rose-gold glow.",
    theme_emerald_peacock: "Emerald Peacock & Ivory",
    theme_emerald_peacock_desc:
      "Deep royal emerald and peacock teal with antique brass accents and feather filigree.",

    // Login Page
    couple_portal: "Login",
    sign_in_tab: "Sign In",
    sign_up_tab: "Create Account",
    sign_in_subtitle: "Welcome back! Sign in to manage your wedding card and blessings.",
    sign_up_subtitle: "New couple? Start here to create your wedding card in minutes.",
    continue_google: "Continue with Google",
    continue_facebook: "Continue with Facebook",
    quick_test_notice: "Instant sample login (No setup needed):",
    demo_login_rohan_priya: "Sign In as Rohan & Priya (Sample Couple)",
    back_to_home: "← Back to Homepage",

    // Dashboard Page
    wedding_dashboard: "Wedding Dashboard",
    approved_shagun_received: "Approved Shagun Received",
    direct_to_upi: "Direct to your UPI:",
    pending_shagun_approvals: "Pending Shagun Approvals",
    awaiting_review: "awaiting review",
    click_to_approve: "Click to review blessings & send thank-you notes →",
    milestones_wishes: "Milestones & Wishes",
    locked_with_active: "locked with active contributions",
    new_gifts_banner: "new gift(s) waiting for your approval!",
    review_approve_now: "Review & Approve Now",
    your_wedding_milestones: "Your Wedding Milestones",
    milestones_subtitle: "Add, manage, and track contributions towards your shared dreams.",
    add_milestone: "Add Milestone",
    no_milestones: "No milestones added yet",
    no_milestones_hint: "Click 'Add Milestone' to pick popular wedding items or specify a custom wish.",
    category: "Category",
    locked: "Locked",
    locked_tooltip: "This wish is locked because guests have contributed towards it.",
    approved: "approved",
    pending: "pending",
    no_card_title: "You haven't created your Wedding Card yet!",
    no_card_subtitle: "Create your card in 1 minute to receive direct UPI gifts and guest blessings.",
    create_card_now: "Create Your Wedding Card Now",

    // Onboarding / Settings
    create_your_card: "Create Your Wedding Card",
    onboarding_subtitle: "Set up your names, custom link, UPI ID, and choose your wedding card theme.",
    partner1_name: "Partner 1 Name (e.g. Groom / Bride) *",
    partner2_name: "Partner 2 Name (e.g. Bride / Groom) *",
    wedding_date: "Wedding Date *",
    public_url_slug: "Unique Public URL Slug *",
    receiving_upi: "Your UPI ID for Direct Shagun Payments *",
    upi_zero_fee_note: "Gifts go directly to your bank account with zero platform fees via UPI deep-link and QR codes.",
    select_theme: "Select Wedding Card Theme *",
    couple_photo: "Couple Photo / Card Header Image (Optional)",
    upload_photo: "Upload Couple Photo",
    uploading: "Uploading...",
    venue: "Wedding Venue / City (Optional)",
    welcome_message: "Welcome Message for Guests (Optional)",
    publish_card_button: "Publish Card & Open Dashboard",
    back_to_dashboard: "Back to Dashboard",

    // Card View (Guest Experience)
    wedding_wishlist_card: "Wedding Wishlist & Shagun Card",
    direct_couple_upi: "Direct Couple UPI:",
    zero_platform_fee: "100% directly to the couple with zero platform fees",
    our_wedding_wishlist: "Our Wedding Wishlist",
    wishlist_guest_subtitle: "Contribute towards any of our dream milestones. Track live progress as blessings pour in!",
    gift_shagun_upi: "Gift Shagun via UPI",
    collected: "collected",
    to_go: "to go",
    fulfilled: "Fulfilled!",
    blessing_wall: "Blessing Wall",
    blessing_wall_subtitle: "Warm wishes and heartfelt blessings showered upon the newlyweds by loved ones.",
    no_blessings_yet: "Be the first to shower your blessings!",
    no_blessings_hint: "Gift a milestone above and leave your heartfelt wishes for the newlyweds.",
    blessed_with_shagun: "Blessed with heartfelt Shagun",

    // Gift & UPI Modal
    blessing_shagun_gift: "Blessing & Shagun Gift",
    guest_name_label: "Your Name (or Family Name) *",
    guest_name_placeholder: "e.g. Ramesh & Anjali Mehra",
    whatsapp_phone_label: "WhatsApp Phone Number (Optional - for thank-you note)",
    shagun_amount_label: "Shagun Amount (₹) *",
    your_blessing_label: "Your Blessing / Wedding Message",
    your_blessing_placeholder: "Write your heartfelt blessing, wishes, or memories for the couple...",
    continue_to_payment: "Continue to UPI Payment",
    amount_to_transfer: "Amount to Transfer:",
    pay_via_upi_app: "Pay via UPI App (GPay / PhonePe / Paytm)",
    pay_mobile_hint: "Tap above to open your UPI app with pre-filled amount and recipient details.",
    scan_qr_hint: "Scan with any UPI App (GPay / PhonePe / Paytm / BHIM)",
    i_have_paid: "I Have Paid",
    back: "Back",
    confirm_payment_title: "Confirm Your Payment",
    confirm_payment_desc: "Please provide your transaction reference or screenshot so the couple can verify and approve your blessing.",
    utr_label: "UPI Reference / UTR Number (Optional)",
    payment_screenshot_label: "Payment Screenshot (Optional)",
    submit_blessing: "Submit Blessing & Shagun",
    submitting_blessing: "Recording Blessing...",
    thank_you_title: "Thank You!",
    thank_you_recorded: "Your blessing and Shagun have been recorded!",
    thank_you_hint: "Once verified by the couple, your blessing will be proudly showcased on their public Blessing Wall.",
    back_to_card: "Back to Wedding Card",

    // Approval Modal & Thank You
    pending_approvals_title: "Pending Shagun Approvals",
    all_caught_up: "All caught up! No pending contributions.",
    view_screenshot: "View Payment Screenshot",
    reject: "Reject",
    approve_thank: "Approve & Thank",
    approval_success_title: "Contribution Approved!",
    say_thanks_to: "Say thank you for their generous gift and blessing:",
    personalized_thanks: "Personalized Thank-You Message:",
    send_thanks_whatsapp: "Send Thanks on WhatsApp",
    copy_thanks: "Copy Thank-You Message",
    copied_thanks: "Copied to Clipboard!",
    skip_now: "Done (Skip sending now)",
  },

  hi: {
    // Navigation
    app_name: "शादी विश",
    login: "लॉगिन",
    logout: "लॉगआउट",
    dashboard: "डैशबोर्ड",
    view_public_card: "सार्वजनिक कार्ड देखें",
    share_card: "कार्ड साझा करें",
    explore_demo_card: "डेमो कार्ड देखें",
    copied: "कॉपी हो गया!",
    copy: "कॉपी करें",
    cancel: "रद्द करें",
    save_changes: "परिवर्तन सहेजें",
    settings: "सेटिंग्स",
    loading: "लोड हो रहा है...",
    shower_flowers: "फूल बरसाएं 🌸",

    // Home Page
    hero_title_1: "आधुनिक भारतीय विवाह",
    hero_title_highlight: "विशलिस्ट व शगुन कार्ड",
    hero_subtitle:
      "अपने विवाह उत्सव को एक डिजिटल कार्ड से सजाएं। देश-विदेश में बसे प्रियजनों से सीधे शून्य-कमीशन यूपीआई द्वारा अपने सपनों के उपहार प्राप्त करें।",
    hero_explore_demo: "डेमो कार्ड का अनुभव लें",
    hero_create_card: "अपना कार्ड बनाएं",
    feature_1_title: "सपनों के माइलस्टोन",
    feature_1_desc:
      "हनीमून टिकट्स, कॉफी मशीन या घर के सामान के लिए विशलिस्ट बनाएं। पहले से उपलब्ध लोकप्रिय उपहारों से तुरंत शुरुआत करें।",
    feature_2_title: "शून्य-शुल्क सीधा यूपीआई",
    feature_2_desc:
      "अतिथि मोबाइल पर GPay, PhonePe या Paytm से एक टैप में भुगतान करें, या डेस्कटॉप पर क्यूआर कोड स्कैन करें। 100% राशि सीधे आपके बैंक में।",
    feature_3_title: "आशीर्वाद दीवार व धन्यवाद",
    feature_3_desc:
      "उपहारों को स्वीकृति दें, आशीर्वाद दीवार पर शुभकामनाएं दिखाएं, और 1-क्लिक में व्हाट्सएप पर धन्यवाद संदेश भेजें।",
    theme_banner_title: "शाही विवाह थीम्स",
    theme_banner_subtitle:
      "किसी भी थीम पर क्लिक करके उसका रंग, शाही सजावट और जीवंत अनुभव अभी देखें।",
    theme_click_to_preview: "थीम देखने के लिए क्लिक करें:",
    preview_theme: "लाइव थीम पूर्वावलोकन",
    footer_text: "शादी विश • भारतीय विवाहों के लिए सप्रेम निर्मित",

    // Themes
    theme_royal_maroon: "रॉयल मैरून और गोल्ड",
    theme_royal_maroon_desc:
      "गहरा सिंदूरी लाल और स्वर्णिम बॉर्डर पारंपरिक मंडला कला के साथ।",
    theme_jaipur_rose: "जयपुर रोज और पीच",
    theme_jaipur_rose_desc:
      "गुलाबी रेशम और आड़ू रंग की छटा, नाजुक जालीदार फूलों के साथ।",
    theme_emerald_peacock: "एमराल्ड मोरपंखी और आइवरी",
    theme_emerald_peacock_desc:
      "गहरा शाही पन्ना और मोरपंखी नीला रंग, पीतल और मोर पंखों की कारीगरी।",

    // Login Page
    couple_portal: "लॉगिन",
    sign_in_tab: "साइन इन",
    sign_up_tab: "नया खाता बनाएं",
    sign_in_subtitle: "पुनः स्वागत है! अपने कार्ड और उपहारों को प्रबंधित करने के लिए लॉगिन करें।",
    sign_up_subtitle: "नए दंपति? कुछ ही मिनटों में अपना डिजिटल विवाह कार्ड बनाएं।",
    continue_google: "Google से आगे बढ़ें",
    continue_facebook: "Facebook से आगे बढ़ें",
    quick_test_notice: "त्वरित परीक्षण लॉगिन (सेटअप की आवश्यकता नहीं):",
    demo_login_rohan_priya: "रोहन व प्रिया के रूप में साइन इन करें (नमूना जोड़ा)",
    back_to_home: "← मुख्य पृष्ठ पर वापस जाएं",

    // Dashboard Page
    wedding_dashboard: "विवाह डैशबोर्ड",
    approved_shagun_received: "स्वीकृत कुल शगुन राशि",
    direct_to_upi: "आपके यूपीआई खाते में:",
    pending_shagun_approvals: "स्वीकृति हेतु लंबित शगुन",
    awaiting_review: "समीक्षा के लिए प्रतीक्षारत",
    click_to_approve: "आशीर्वाद स्वीकृत करने व धन्यवाद भेजने के लिए क्लिक करें →",
    milestones_wishes: "उपहार व विशलिस्ट",
    locked_with_active: "प्राप्त उपहारों के कारण लॉक",
    new_gifts_banner: "नए उपहार आपकी स्वीकृति के लिए प्रतीक्षारत हैं!",
    review_approve_now: "समीक्षा करें और स्वीकृत करें",
    your_wedding_milestones: "आपकी विवाह विशलिस्ट",
    milestones_subtitle: "अपने साझा सपनों के लिए उपहार जोड़ें और प्रगति देखें।",
    add_milestone: "नया उपहार जोड़ें",
    no_milestones: "अभी तक कोई उपहार नहीं जोड़ा गया",
    no_milestones_hint: "'नया उपहार जोड़ें' पर क्लिक करके लोकप्रिय उपहार चुनें।",
    category: "श्रेणी",
    locked: "लॉक्ड",
    locked_tooltip: "यह विश लॉक है क्योंकि अतिथियों ने इसके लिए योगदान दिया है।",
    approved: "स्वीकृत",
    pending: "लंबित",
    no_card_title: "आपने अभी तक अपना विवाह कार्ड नहीं बनाया है!",
    no_card_subtitle: "सीधा यूपीआई शगुन और आशीर्वाद प्राप्त करने के लिए 1 मिनट में अपना कार्ड बनाएं।",
    create_card_now: "अपना विवाह कार्ड अभी बनाएं",

    // Onboarding / Settings
    create_your_card: "अपना विवाह कार्ड बनाएं",
    onboarding_subtitle: "अपने नाम, कस्टम लिंक, यूपीआई आईडी दर्ज करें और सुंदर थीम चुनें।",
    partner1_name: "वर / वधू का नाम *",
    partner2_name: "वधू / वर का नाम *",
    wedding_date: "विवाह की शुभ तिथि *",
    public_url_slug: "अनूठी सार्वजनिक URL लिंक *",
    receiving_upi: "शगुन प्राप्त करने हेतु यूपीआई आईडी *",
    upi_zero_fee_note: "उपहार सीधे आपके बैंक खाते में बिना किसी प्लेटफ़ॉर्म शुल्क के जमा होते हैं।",
    select_theme: "विवाह कार्ड की थीम चुनें *",
    couple_photo: "दंपति की फोटो / मुख्य चित्र (वैकल्पिक)",
    upload_photo: "फोटो अपलोड करें",
    uploading: "अपलोड हो रहा है...",
    venue: "विवाह स्थल / शहर (वैकल्पिक)",
    welcome_message: "अतिथियों के लिए स्वागत संदेश (वैकल्पिक)",
    publish_card_button: "कार्ड प्रकाशित करें और डैशबोर्ड खोलें",
    back_to_dashboard: "डैशबोर्ड पर वापस जाएं",

    // Card View (Guest Experience)
    wedding_wishlist_card: "विवाह विशलिस्ट व शगुन कार्ड",
    direct_couple_upi: "दंपति की यूपीआई आईडी:",
    zero_platform_fee: "100% राशि सीधे दंपति के खाते में, शून्य प्लेटफ़ॉर्म शुल्क",
    our_wedding_wishlist: "हमारी विवाह विशलिस्ट",
    wishlist_guest_subtitle: "हमारे किसी भी सपने के लिए योगदान दें और लाइव प्रगति देखें!",
    gift_shagun_upi: "यूपीआई द्वारा शगुन भेंट करें",
    collected: "प्राप्त",
    to_go: "शेष",
    fulfilled: "पूर्ण हुआ!",
    blessing_wall: "आशीर्वाद दीवार",
    blessing_wall_subtitle: "परिवार और प्रियजनों द्वारा नवविवाहित जोड़े को दी गई शुभकामनाएं।",
    no_blessings_yet: "सबसे पहले अपना आशीर्वाद और प्यार भेजें!",
    no_blessings_hint: "ऊपर दिए गए किसी उपहार पर क्लिक करके अपने विचार साझा करें।",
    blessed_with_shagun: "स्नेह व शगुन सहित आशीर्वाद दिया",

    // Gift & UPI Modal
    blessing_shagun_gift: "आशीर्वाद व शगुन उपहार",
    guest_name_label: "आपका नाम (या परिवार का नाम) *",
    guest_name_placeholder: "उदा. रमेश व अंजलि मेहरा",
    whatsapp_phone_label: "व्हाट्सएप फोन नंबर (वैकल्पिक - धन्यवाद संदेश के लिए)",
    shagun_amount_label: "शगुन राशि (₹) *",
    your_blessing_label: "आपका आशीर्वाद व शुभकामना संदेश",
    your_blessing_placeholder: "दंपति के लिए अपने हार्दिक विचार और शुभकामनाएं लिखें...",
    continue_to_payment: "यूपीआई भुगतान के लिए आगे बढ़ें",
    amount_to_transfer: "भेजने हेतु राशि:",
    pay_via_upi_app: "यूपीआई ऐप द्वारा भुगतान करें (GPay / PhonePe / Paytm)",
    pay_mobile_hint: "प्री-फिल्ड विवरण के साथ अपना यूपीआई ऐप खोलने के लिए ऊपर टैप करें।",
    scan_qr_hint: "किसी भी यूपीआई ऐप से स्कैन करें (GPay / PhonePe / Paytm / BHIM)",
    i_have_paid: "मैंने भुगतान कर दिया है",
    back: "पीछे जाएं",
    confirm_payment_title: "अपने भुगतान की पुष्टि करें",
    confirm_payment_desc: "कृपया अपना संदर्भ नंबर या स्क्रीनशॉट दें ताकि दंपति आपके आशीर्वाद को स्वीकृत कर सके।",
    utr_label: "यूपीआई संदर्भ / यूटीआर नंबर (वैकल्पिक)",
    payment_screenshot_label: "भुगतान का स्क्रीनशॉट (वैकल्पिक)",
    submit_blessing: "आशीर्वाद व शगुन सबमिट करें",
    submitting_blessing: "रिकॉर्ड किया जा रहा है...",
    thank_you_title: "धन्यवाद!",
    thank_you_recorded: "आपका आशीर्वाद और शगुन दर्ज कर लिया गया है!",
    thank_you_hint: "दंपति द्वारा सत्यापित होते ही यह आशीर्वाद दीवार पर गर्व से प्रदर्शित होगा।",
    back_to_card: "विवाह कार्ड पर वापस जाएं",

    // Approval Modal & Thank You
    pending_approvals_title: "लंबित शगुन स्वीकृतियां",
    all_caught_up: "सब कुछ अद्यतन है! कोई नया उपहार लंबित नहीं है।",
    view_screenshot: "भुगतान स्क्रीनशॉट देखें",
    reject: "अस्वीकार करें",
    approve_thank: "स्वीकृत करें व धन्यवाद दें",
    approval_success_title: "उपहार स्वीकृत हुआ!",
    say_thanks_to: "उदार उपहार और आशीर्वाद के लिए धन्यवाद संदेश भेजें:",
    personalized_thanks: "व्यक्तिगत धन्यवाद संदेश:",
    send_thanks_whatsapp: "व्हाट्सएप पर धन्यवाद भेजें",
    copy_thanks: "धन्यवाद संदेश कॉपी करें",
    copied_thanks: "क्लिपबोर्ड पर कॉपी किया गया!",
    skip_now: "पूर्ण (बाद में भेजें)",
  },

  bn: {
    // Navigation
    app_name: "শাদী উইশ",
    login: "লগইন",
    logout: "লগআউট",
    dashboard: "ড্যাশবোর্ড",
    view_public_card: "পাবলিক কার্ড দেখুন",
    share_card: "কার্ড শেয়ার করুন",
    explore_demo_card: "ডেমো কার্ড দেখুন",
    copied: "কপি হয়েছে!",
    copy: "কপি করুন",
    cancel: "বাতিল করুন",
    save_changes: "পরিবর্তন সংরক্ষণ করুন",
    settings: "সেটিংস",
    loading: "লোড হচ্ছে...",
    shower_flowers: "ফুল বর্ষণ করুন 🌸",

    // Home Page
    hero_title_1: "আধুনিক ভারতীয় বিবাহ",
    hero_title_highlight: "উইশলিস্ট ও শগুন কার্ড",
    hero_subtitle:
      "আপনার বিবাহ উৎসবকে একটি সুন্দর ডিজিটাল কার্ডের মাধ্যমে সাজিয়ে তুলুন। দেশে-বিদেশে থাকা প্রিয়জনদের কাছ থেকে সরাসরি জিরো-কমিশন ইউপিআইয়ের মাধ্যমে উপহার ও আশীর্বাদ গ্রহণ করুন।",
    hero_explore_demo: "ডেমো কার্ড দেখুন",
    hero_create_card: "নিজের কার্ড তৈরি করুন",
    feature_1_title: "স্বপ্নের মাইলফলক",
    feature_1_desc:
      "হানিমুন ফ্লাইট, কফি মেশিন বা গৃহসজ্জার জন্য উইশলিস্ট তৈরি করুন। জনপ্রিয় উপহারের তালিকা থেকে সহজেই শুরু করুন।",
    feature_2_title: "জিরো-ফি সরাসরি ইউপিআই",
    feature_2_desc:
      "অতিথিরা মোবাইলে GPay, PhonePe বা Paytm দিয়ে এক ক্লিকে উপহার পাঠাতে পারেন অথবা ডেস্কটপে কিউআর কোড স্ক্যান করতে পারেন। ১০০% অর্থ সরাসরি আপনার ব্যাংকে।",
    feature_3_title: "আশীর্বাদ দেয়াল ও ধন্যবাদ",
    feature_3_desc:
      "উপহার অনুমোদন করুন, আশীর্বাদ দেয়ালে শুভেচ্ছা প্রদর্শন করুন এবং এক ক্লিকে হোয়াটসঅ্যাপে ধন্যবাদ বার্তা পাঠান।",
    theme_banner_title: "রাজকীয় বিবাহ থিমসমূহ",
    theme_banner_subtitle:
      "যেকোনো থিমে ক্লিক করে তার রঙ, রাজকীয় অলঙ্করণ এবং জীবন্ত রূপ এখনই দেখুন।",
    theme_click_to_preview: "থিম প্রিভিউ করতে ক্লিক করুন:",
    preview_theme: "লাইভ থিম প্রিভিউ",
    footer_text: "শাদী উইশ • বিবাহের জন্য সপ্রেম নির্মিত",

    // Themes
    theme_royal_maroon: "রয়্যাল মেরুন ও গোল্ড",
    theme_royal_maroon_desc:
      "ঐতিহ্যবাহী মন্ডলা শিল্পের সাথে গাঢ় সিঁদুরে লাল এবং প্রাচীন স্বর্ণালী বর্ডার।",
    theme_jaipur_rose: "জয়পুর রোজ ও পিচ",
    theme_jaipur_rose_desc:
      "গোলাপি রেশম ও পিচ রঙের আভা, সূক্ষ্ম ফুলের নকশার সাথে।",
    theme_emerald_peacock: "পান্না ময়ূরকণ্ঠী ও আইভরি",
    theme_emerald_peacock_desc:
      "গাঢ় রাজকীয় পান্না ও ময়ূরকণ্ঠী নীল রঙ, খাঁটি পিতলের শৈল্পিক ছোঁয়ায়।",

    // Login Page
    couple_portal: "লগইন",
    sign_in_tab: "সাইন ইন",
    sign_up_tab: "নতুন অ্যাকাউন্ট খুলুন",
    sign_in_subtitle: "স্বাগতম! আপনার কার্ড ও আশীর্বাদ পরিচালনা করতে লগইন করুন।",
    sign_up_subtitle: "নতুন দম্পতি? কয়েক মিনিটের মধ্যে আপনার ডিজিটাল বিবাহ কার্ড তৈরি করুন।",
    continue_google: "Google দিয়ে চালিয়ে যান",
    continue_facebook: "Facebook দিয়ে চালিয়ে যান",
    quick_test_notice: "তাত্ক্ষণিক পরীক্ষামূলক লগইন (কোনো সেটআপ প্রয়োজন নেই):",
    demo_login_rohan_priya: "রোহন ও প্রিয়া হিসেবে সাইন ইন করুন (নমুনা দম্পতি)",
    back_to_home: "← হোমপেজে ফিরে যান",

    // Dashboard Page
    wedding_dashboard: "বিবাহ ড্যাশবোর্ড",
    approved_shagun_received: "অনুমোদিত মোট শগুন উপহার",
    direct_to_upi: "আপনার ইউপিআই অ্যাকাউন্টে:",
    pending_shagun_approvals: "অনুমোদনের জন্য অপেক্ষমান শগুন",
    awaiting_review: "পর্যালোচনার অপেক্ষায়",
    click_to_approve: "আশীর্বাদ অনুমোদন করতে ও ধন্যবাদ পাঠাতে ক্লিক করুন →",
    milestones_wishes: "উপহার ও উইশলিস্ট",
    locked_with_active: "প্রাপ্ত উপহারের কারণে লক করা হয়েছে",
    new_gifts_banner: "টি নতুন উপহার আপনার অনুমোদনের অপেক্ষায় রয়েছে!",
    review_approve_now: "পর্যালোচনা ও অনুমোদন করুন",
    your_wedding_milestones: "আপনার বিবাহ উইশলিস্ট",
    milestones_subtitle: "আপনার যৌথ স্বপ্নের উপহার যোগ করুন ও উপহারের অগ্রগতি ট্র্যাক করুন।",
    add_milestone: "নতুন উপহার যোগ করুন",
    no_milestones: "এখনো কোনো উপহার যোগ করা হয়নি",
    no_milestones_hint: "'নতুন উপহার যোগ করুন' বাটনে ক্লিক করে জনপ্রিয় উপহার বেছে নিন।",
    category: "বিভাগ",
    locked: "লকড",
    locked_tooltip: "এই উইশটি লক করা আছে কারণ অতিথিরা এতে উপহার দিয়েছেন।",
    approved: "অনুমোদিত",
    pending: "অপেক্ষমান",
    no_card_title: "আপনি এখনো আপনার বিবাহ কার্ড তৈরি করেননি!",
    no_card_subtitle: "সরাসরি ইউপিআই শগুন ও আশীর্বাদ পেতে ১ মিনিটে আপনার কার্ড তৈরি করুন।",
    create_card_now: "এখনই আপনার বিবাহ কার্ড তৈরি করুন",

    // Onboarding / Settings
    create_your_card: "আপনার বিবাহ কার্ড তৈরি করুন",
    onboarding_subtitle: "নাম, নিজস্ব লিংক, ইউপিআই আইডি পূরণ করুন এবং সুন্দর থিম নির্বাচন করুন।",
    partner1_name: "বর / কনের নাম *",
    partner2_name: "কনে / বরের নাম *",
    wedding_date: "বিবাহের শুভ তারিখ *",
    public_url_slug: "অনন্য পাবলিক URL লিংক *",
    receiving_upi: "শগুন উপহার পাওয়ার ইউপিআই আইডি *",
    upi_zero_fee_note: "উপহার সরাসরি আপনার ব্যাংক অ্যাকাউন্টে কোনো প্ল্যাটফর্ম ফি ছাড়াই জমা হয়।",
    select_theme: "বিবাহ কার্ডের থিম নির্বাচন করুন *",
    couple_photo: "দম্পতির ছবি / হেডার ছবি (ঐচ্ছিক)",
    upload_photo: "ছবি আপলোড করুন",
    uploading: "আপলোড হচ্ছে...",
    venue: "বিবাহের স্থান / শহর (ঐচ্ছিক)",
    welcome_message: "অতিথিদের জন্য স্বাগত বার্তা (ঐচ্ছিক)",
    publish_card_button: "কার্ড প্রকাশ করুন ও ড্যাশবোর্ড খুলুন",
    back_to_dashboard: "ড্যাশবোর্ডে ফিরে যান",

    // Card View (Guest Experience)
    wedding_wishlist_card: "বিবাহ উইশলিস্ট ও শগুন কার্ড",
    direct_couple_upi: "দম্পতির ইউপিআই আইডি:",
    zero_platform_fee: "১০০% অর্থ সরাসরি দম্পতির অ্যাকাউন্টে, কোনো অতিরিক্ত ফি নেই",
    our_wedding_wishlist: "আমাদের বিবাহ উইশলিস্ট",
    wishlist_guest_subtitle: "আমাদের যেকোনো স্বপ্নে উপহার দিন এবং লাইভ অগ্রগতি দেখুন!",
    gift_shagun_upi: "ইউপিআই মাধ্যমে শগুন দিন",
    collected: "সংগৃহীত",
    to_go: "বাকি",
    fulfilled: "পূর্ণ হয়েছে!",
    blessing_wall: "আশীর্বাদ দেয়াল",
    blessing_wall_subtitle: "পরিবার ও প্রিয়জনদের আন্তরিক আশীর্বাদ ও উষ্ণ শুভকামনা।",
    no_blessings_yet: "সবার প্রথমে আপনার শুভকামনা ও আশীর্বাদ পাঠান!",
    no_blessings_hint: "উপরের যেকোনো উপহারে ক্লিক করে নবদম্পতির জন্য আপনার মনের কথা জানান।",
    blessed_with_shagun: "স্নেহ ও উপহার সহ আশীর্বাদ করেছেন",

    // Gift & UPI Modal
    blessing_shagun_gift: "আশীর্বাদ ও শগুন উপহার",
    guest_name_label: "আপনার নাম (বা পরিবারের নাম) *",
    guest_name_placeholder: "যেমন: সুব্রত ও অনন্যা সেন",
    whatsapp_phone_label: "হোয়াটসঅ্যাপ নম্বর (ঐচ্ছিক - ধন্যবাদ বার্তার জন্য)",
    shagun_amount_label: "শগুন উপহারের পরিমাণ (₹) *",
    your_blessing_label: "আপনার আশীর্বাদ ও শুভেচ্ছা বার্তা",
    your_blessing_placeholder: "নবদম্পতির জন্য আপনার ভালোবাসা ও শুভকামনা লিখুন...",
    continue_to_payment: "ইউপিআই পেমেন্টে এগিয়ে যান",
    amount_to_transfer: "প্রেরণীয় পরিমাণ:",
    pay_via_upi_app: "ইউপিআই অ্যাপ দিয়ে পেমেন্ট করুন (GPay / PhonePe / Paytm)",
    pay_mobile_hint: "স্বয়ংক্রিয় বিবরণ সহ আপনার ইউপিআই অ্যাপ খুলতে উপরে ট্যাপ করুন।",
    scan_qr_hint: "যেকোনো ইউপিআই অ্যাপ দিয়ে কিউআর কোড স্ক্যান করুন",
    i_have_paid: "আমি পেমেন্ট সম্পন্ন করেছি",
    back: "ফিরে যান",
    confirm_payment_title: "আপনার পেমেন্ট নিশ্চিত করুন",
    confirm_payment_desc: "দয়া করে ট্রানজ্যাকশন রেফারেন্স বা স্ক্রিনশট দিন যাতে দম্পতি আপনার উপহার অনুমোদন করতে পারে।",
    utr_label: "ইউপিআই রেফারেন্স / ইউটিআর নম্বর (ঐচ্ছিক)",
    payment_screenshot_label: "পেমেন্টের স্ক্রিনশট (ঐচ্ছিক)",
    submit_blessing: "আশীর্বাদ ও উপহার জমা দিন",
    submitting_blessing: "রেকর্ড করা হচ্ছে...",
    thank_you_title: "ধন্যবাদ!",
    thank_you_recorded: "আপনার আশীর্বাদ ও শগুন উপহার রেকর্ড করা হয়েছে!",
    thank_you_hint: "দম্পতি যাচাই করার সাথে সাথেই এটি আশীর্বাদ দেয়ালে গর্বের সাথে প্রদর্শিত হবে।",
    back_to_card: "বিবাহ কার্ডে ফিরে যান",

    // Approval Modal & Thank You
    pending_approvals_title: "অপেক্ষমান শগুন অনুমোদন",
    all_caught_up: "সব আপডেট আছে! কোনো উপহার অপেক্ষায় নেই।",
    view_screenshot: "পেমেন্ট স্ক্রিনশট দেখুন",
    reject: "প্রত্যাখ্যান করুন",
    approve_thank: "অনুমোদন ও ধন্যবাদ দিন",
    approval_success_title: "উপহার অনুমোদিত হয়েছে!",
    say_thanks_to: "তাদের আন্তরিক উপহার ও ভালোবাসার জন্য ধন্যবাদ জানান:",
    personalized_thanks: "ব্যক্তিগত ধন্যবাদ বার্তা:",
    send_thanks_whatsapp: "হোয়াটসঅ্যাপে ধন্যবাদ পাঠান",
    copy_thanks: "ধন্যবাদ বার্তা কপি করুন",
    copied_thanks: "ক্লিপবোর্ডে কপি করা হয়েছে!",
    skip_now: "সম্পন্ন (পরে পাঠাবেন)",
  },
};
