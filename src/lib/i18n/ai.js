// src/lib/i18n/ai.js
// Words for the GOAT AI chat window and the /pay pages, in all 10 languages.
// {n}, {date}, {price} are filled in by the page. (ha/yo/ig/ar/hi/fa: please have a native speaker review)
export const AI = {
  en: {
    // NEW: GOAT Guard Pro (Telegram groups) on the pay page. Other languages fall back to these English words.
    guardTitle: "GOAT Guard Pro", guardSub: "Protection for your Telegram group, anywhere in the world. 30 days, no auto-renew. Any Visa or Mastercard.",
    guardPerks: "Removes messages with 🔴 High risk coins · Blocks links from new members for 24 hours · Removes links to brand-new websites and to platforms on official warning lists · /report: your group's week in numbers · No GOAT promo button in your group",
    guard_month: "30 days",
    open: "Ask GOAT AI", title: "GOAT AI", subtitle: "Crypto & scam expert",
    welcome: "Hi! I'm GOAT. Ask me about any coin, platform or crypto topic, or how to use this site.",
    placeholder: "Ask anything about crypto…", send: "Send", thinking: "GOAT is thinking…",
    error: "Something went wrong. Please try again.", close: "Close chat",
    loginTitle: "Log in to chat with GOAT AI. Your first 10 chats are free.", login: "Log in", signup: "Create free account",
    freeLeft: "{n} free chats left", activeUntil: "Active until {date}",
    locked: "You've used your free chats. Keep going from ₦500 a week.", capped: "You've reached today's limit. It resets tomorrow.",
    subscribe: "Get GOAT AI", viewCheck: "View full check", official: "Official", copycat: "Possible copycat",
    disclaimer: "Not financial advice.",
    payTitle: "Get GOAT AI", paySub: "Your crypto and scam expert, on WhatsApp and goatwatch.app.",
    goatId: "GOAT ID", goatIdHelp: "Send subscribe to the GOAT WhatsApp bot to get yours, or log in to fill it in.",
    email: "Email (for your receipt)", week: "7 days", month: "30 days", pay: "Pay {price}",
    secure: "Secure payment by Paystack: card, bank transfer or USSD. We never see your card details.",
    perks: "Expert answers on coins, DeFi and scams · Company Check for platforms like CBEX · Live prices and news · Works on WhatsApp and the website",
    doneOk: "Payment received ✓ GOAT AI is active until {date}.", donePending: "Confirming your payment…",
    doneFail: "We couldn't confirm this payment yet. If you were charged, email support@goatwatch.app with your GOAT ID.",
    more: "Ask \"more\" for the rest.",          // NEW: shown when a long answer was cut short
    linkWa: "Link WhatsApp", linkHelp: "Send this message to GOAT on WhatsApp within 10 minutes. Your pass will then work in both places.", linkOpen: "Open WhatsApp", linked: "WhatsApp linked ✓", // NEW: link WhatsApp
    attach: "Add a screenshot", shot: "Screenshot", badImage: "That picture couldn't be read. Try another screenshot.", // NEW: screenshots in the chat
    agreePre: "By paying, you agree to our", agreeTerms: "Terms of Use (including refunds)", agreeAnd: "and", agreePrivacy: "Privacy Policy", // NEW: pay-page consent line
    active: "GOAT AI is active", planWeek: "Weekly pass", planMonth: "Monthly pass", planPass: "Your pass", left: "{n} days left · until {date}", left1: "Last day · until {date}", upTitle: "Upgrade to monthly", upSub: "{price} for 30 days, cheaper than weekly passes. The new days are added on top of the days you have left.", extTitle: "Stay protected: add 30 days", extSub: "{price}, added on top of the days you have left.", upBtn: "Upgrade · {price}", extBtn: "Add 30 days · {price}", askAi: "Ask GOAT AI", payActive: "Your {plan} is active until {date}. Anything you buy now is added on top, so you never lose days.",  // NEW: plan status + upgrade (after paying)
    back: "Back to GOAT", badInput: "Check your GOAT ID and email.",
  },
  fr: {
    open: "Demander à GOAT AI", title: "GOAT AI", subtitle: "Expert crypto et arnaques",
    welcome: "Bonjour ! Je suis GOAT. Posez-moi vos questions sur une crypto, une plateforme ou un sujet crypto, ou sur l'utilisation du site.",
    placeholder: "Posez votre question sur la crypto…", send: "Envoyer", thinking: "GOAT réfléchit…",
    error: "Un problème est survenu. Réessayez.", close: "Fermer le chat",
    loginTitle: "Connectez-vous pour discuter avec GOAT AI. Vos 10 premières discussions sont gratuites.", login: "Se connecter", signup: "Créer un compte gratuit",
    freeLeft: "{n} discussions gratuites restantes", activeUntil: "Actif jusqu'au {date}",
    locked: "Vous avez utilisé vos discussions gratuites. Continuez à partir de 500 ₦ par semaine.", capped: "Limite du jour atteinte. Elle se réinitialise demain.",
    subscribe: "Obtenir GOAT AI", viewCheck: "Voir l'analyse complète", official: "Officiel", copycat: "Copie possible",
    disclaimer: "Pas un conseil financier.",
    payTitle: "Obtenir GOAT AI", paySub: "Votre expert crypto et arnaques, sur WhatsApp et goatwatch.app.",
    goatId: "ID GOAT", goatIdHelp: "Envoyez abonner au bot WhatsApp GOAT pour obtenir le vôtre, ou connectez-vous pour le remplir.",
    email: "E-mail (pour votre reçu)", week: "7 jours", month: "30 jours", pay: "Payer {price}",
    secure: "Paiement sécurisé par Paystack : carte, virement ou USSD. Nous ne voyons jamais vos données de carte.",
    perks: "Réponses d'expert sur les cryptos, la DeFi et les arnaques · Vérification d'entreprises comme CBEX · Prix et actualités en direct · Sur WhatsApp et le site",
    doneOk: "Paiement reçu ✓ GOAT AI est actif jusqu'au {date}.", donePending: "Confirmation du paiement…",
    doneFail: "Nous n'avons pas encore pu confirmer ce paiement. Si vous avez été débité, écrivez à support@goatwatch.app avec votre ID GOAT.",
    more: "Demandez « plus » pour la suite.",          // NEW: shown when a long answer was cut short
    linkWa: "Lier WhatsApp", linkHelp: "Envoyez ce message à GOAT sur WhatsApp dans les 10 minutes. Votre accès fonctionnera ensuite aux deux endroits.", linkOpen: "Ouvrir WhatsApp", linked: "WhatsApp lié ✓", // NEW: link WhatsApp
    attach: "Ajouter une capture d'écran", shot: "Capture d'écran", badImage: "Impossible de lire cette image. Essayez une autre capture.", // NEW: screenshots in the chat
    agreePre: "En payant, vous acceptez nos", agreeTerms: "Conditions d'utilisation (y compris les remboursements)", agreeAnd: "et notre", agreePrivacy: "Politique de confidentialité", // NEW: pay-page consent line
    active: "GOAT AI est actif", planWeek: "Pass hebdomadaire", planMonth: "Pass mensuel", planPass: "Votre pass", left: "{n} jours restants · jusqu'au {date}", left1: "Dernier jour · jusqu'au {date}", upTitle: "Passez au mensuel", upSub: "{price} pour 30 jours, moins cher que les pass hebdomadaires. Les nouveaux jours s'ajoutent à ceux qu'il vous reste.", extTitle: "Restez protégé : ajoutez 30 jours", extSub: "{price}, ajoutés aux jours qu'il vous reste.", upBtn: "Passer au mensuel · {price}", extBtn: "Ajouter 30 jours · {price}", askAi: "Demander à GOAT AI", payActive: "Votre {plan} est actif jusqu'au {date}. Tout nouvel achat s'ajoute, vous ne perdez aucun jour.",  // NEW: plan status + upgrade (after paying)
    back: "Retour à GOAT", badInput: "Vérifiez votre ID GOAT et votre e-mail.",
  },
  es: {
    open: "Pregunta a GOAT AI", title: "GOAT AI", subtitle: "Experto en cripto y estafas",
    welcome: "¡Hola! Soy GOAT. Pregúntame sobre cualquier moneda, plataforma o tema cripto, o cómo usar este sitio.",
    placeholder: "Pregunta lo que quieras sobre cripto…", send: "Enviar", thinking: "GOAT está pensando…",
    error: "Algo salió mal. Inténtalo de nuevo.", close: "Cerrar chat",
    loginTitle: "Inicia sesión para chatear con GOAT AI. Tus primeros 10 chats son gratis.", login: "Iniciar sesión", signup: "Crear cuenta gratis",
    freeLeft: "Te quedan {n} chats gratis", activeUntil: "Activo hasta el {date}",
    locked: "Usaste tus chats gratis. Sigue desde ₦500 a la semana.", capped: "Llegaste al límite de hoy. Se reinicia mañana.",
    subscribe: "Obtener GOAT AI", viewCheck: "Ver revisión completa", official: "Oficial", copycat: "Posible copia",
    disclaimer: "No es asesoramiento financiero.",
    payTitle: "Obtener GOAT AI", paySub: "Tu experto en cripto y estafas, en WhatsApp y goatwatch.app.",
    goatId: "ID de GOAT", goatIdHelp: "Envía suscribir al bot de WhatsApp de GOAT para obtener el tuyo, o inicia sesión para completarlo.",
    email: "Correo (para tu recibo)", week: "7 días", month: "30 días", pay: "Pagar {price}",
    secure: "Pago seguro con Paystack: tarjeta, transferencia o USSD. Nunca vemos los datos de tu tarjeta.",
    perks: "Respuestas expertas sobre monedas, DeFi y estafas · Revisión de empresas como CBEX · Precios y noticias en vivo · En WhatsApp y en la web",
    doneOk: "Pago recibido ✓ GOAT AI está activo hasta el {date}.", donePending: "Confirmando tu pago…",
    doneFail: "Aún no pudimos confirmar este pago. Si te cobraron, escribe a support@goatwatch.app con tu ID de GOAT.",
    more: "Pide «más» para el resto.",          // NEW: shown when a long answer was cut short
    linkWa: "Vincular WhatsApp", linkHelp: "Envía este mensaje a GOAT en WhatsApp en los próximos 10 minutos. Tu pase funcionará en ambos lugares.", linkOpen: "Abrir WhatsApp", linked: "WhatsApp vinculado ✓", // NEW: link WhatsApp
    attach: "Añadir una captura de pantalla", shot: "Captura de pantalla", badImage: "No se pudo leer esa imagen. Prueba con otra captura.", // NEW: screenshots in the chat
    agreePre: "Al pagar, aceptas nuestros", agreeTerms: "Términos de uso (incluidos los reembolsos)", agreeAnd: "y nuestra", agreePrivacy: "Política de privacidad", // NEW: pay-page consent line
    active: "GOAT AI está activo", planWeek: "Pase semanal", planMonth: "Pase mensual", planPass: "Tu pase", left: "Quedan {n} días · hasta el {date}", left1: "Último día · hasta el {date}", upTitle: "Pásate al mensual", upSub: "{price} por 30 días, más barato que los pases semanales. Los días nuevos se suman a los que te quedan.", extTitle: "Sigue protegido: añade 30 días", extSub: "{price}, sumados a los días que te quedan.", upBtn: "Pasar al mensual · {price}", extBtn: "Añadir 30 días · {price}", askAi: "Preguntar a GOAT AI", payActive: "Tu {plan} está activo hasta el {date}. Lo que compres ahora se suma, así no pierdes días.",  // NEW: plan status + upgrade (after paying)
    back: "Volver a GOAT", badInput: "Revisa tu ID de GOAT y tu correo.",
  },
  pt: {
    open: "Pergunte ao GOAT AI", title: "GOAT AI", subtitle: "Especialista em cripto e golpes",
    welcome: "Olá! Eu sou o GOAT. Pergunte sobre qualquer moeda, plataforma ou tema cripto, ou como usar este site.",
    placeholder: "Pergunte qualquer coisa sobre cripto…", send: "Enviar", thinking: "GOAT está pensando…",
    error: "Algo deu errado. Tente novamente.", close: "Fechar chat",
    loginTitle: "Entre para conversar com o GOAT AI. Suas primeiras 10 conversas são grátis.", login: "Entrar", signup: "Criar conta grátis",
    freeLeft: "{n} conversas grátis restantes", activeUntil: "Ativo até {date}",
    locked: "Você usou suas conversas grátis. Continue a partir de ₦500 por semana.", capped: "Você atingiu o limite de hoje. Ele reinicia amanhã.",
    subscribe: "Obter GOAT AI", viewCheck: "Ver verificação completa", official: "Oficial", copycat: "Possível cópia",
    disclaimer: "Não é conselho financeiro.",
    payTitle: "Obter GOAT AI", paySub: "Seu especialista em cripto e golpes, no WhatsApp e em goatwatch.app.",
    goatId: "ID GOAT", goatIdHelp: "Envie assinar ao bot do GOAT no WhatsApp para obter o seu, ou entre para preencher.",
    email: "E-mail (para o recibo)", week: "7 dias", month: "30 dias", pay: "Pagar {price}",
    secure: "Pagamento seguro pela Paystack: cartão, transferência ou USSD. Nunca vemos os dados do seu cartão.",
    perks: "Respostas especializadas sobre moedas, DeFi e golpes · Verificação de empresas como a CBEX · Preços e notícias ao vivo · No WhatsApp e no site",
    doneOk: "Pagamento recebido ✓ O GOAT AI está ativo até {date}.", donePending: "Confirmando seu pagamento…",
    doneFail: "Ainda não conseguimos confirmar este pagamento. Se você foi cobrado, envie um e-mail para support@goatwatch.app com seu ID GOAT.",
    more: "Peça \"mais\" para o restante.",          // NEW: shown when a long answer was cut short
    linkWa: "Vincular WhatsApp", linkHelp: "Envie esta mensagem ao GOAT no WhatsApp em até 10 minutos. Seu passe vai funcionar nos dois lugares.", linkOpen: "Abrir WhatsApp", linked: "WhatsApp vinculado ✓", // NEW: link WhatsApp
    attach: "Adicionar uma captura de tela", shot: "Captura de tela", badImage: "Não foi possível ler essa imagem. Tente outra captura.", // NEW: screenshots in the chat
    agreePre: "Ao pagar, você concorda com nossos", agreeTerms: "Termos de Uso (incluindo reembolsos)", agreeAnd: "e nossa", agreePrivacy: "Política de Privacidade", // NEW: pay-page consent line
    active: "O GOAT AI está ativo", planWeek: "Passe semanal", planMonth: "Passe mensal", planPass: "Seu passe", left: "Faltam {n} dias · até {date}", left1: "Último dia · até {date}", upTitle: "Mude para o mensal", upSub: "{price} por 30 dias, mais barato que os passes semanais. Os novos dias são somados aos que você ainda tem.", extTitle: "Continue protegido: adicione 30 dias", extSub: "{price}, somados aos dias que você ainda tem.", upBtn: "Mudar para o mensal · {price}", extBtn: "Adicionar 30 dias · {price}", askAi: "Perguntar ao GOAT AI", payActive: "Seu {plan} está ativo até {date}. O que você comprar agora é somado, então você não perde dias.",  // NEW: plan status + upgrade (after paying)
    back: "Voltar ao GOAT", badInput: "Verifique seu ID GOAT e o e-mail.",
  },
  ar: {
    open: "اسأل GOAT AI", title: "GOAT AI", subtitle: "خبير العملات الرقمية والاحتيال",
    welcome: "مرحبًا! أنا GOAT. اسألني عن أي عملة أو منصة أو موضوع في العملات الرقمية، أو عن طريقة استخدام هذا الموقع.",
    placeholder: "اسأل أي شيء عن العملات الرقمية…", send: "إرسال", thinking: "GOAT يفكر…",
    error: "حدث خطأ ما. حاول مرة أخرى.", close: "إغلاق المحادثة",
    loginTitle: "سجّل الدخول للتحدث مع GOAT AI. أول 10 محادثات مجانية.", login: "تسجيل الدخول", signup: "إنشاء حساب مجاني",
    freeLeft: "متبقٍ {n} محادثات مجانية", activeUntil: "مفعّل حتى {date}",
    locked: "لقد استخدمت محادثاتك المجانية. تابع ابتداءً من 500 نيرة أسبوعيًا.", capped: "وصلت إلى حد اليوم. يتجدد غدًا.",
    subscribe: "احصل على GOAT AI", viewCheck: "عرض الفحص الكامل", official: "رسمي", copycat: "قد تكون مقلّدة",
    disclaimer: "ليست نصيحة مالية.",
    payTitle: "احصل على GOAT AI", paySub: "خبيرك في العملات الرقمية والاحتيال، على واتساب وعلى goatwatch.app.",
    goatId: "معرّف GOAT", goatIdHelp: "أرسل «اشتراك» إلى بوت GOAT على واتساب للحصول على معرّفك، أو سجّل الدخول لملئه تلقائيًا.",
    email: "البريد الإلكتروني (للإيصال)", week: "7 أيام", month: "30 يومًا", pay: "ادفع {price}",
    secure: "دفع آمن عبر Paystack: بطاقة أو تحويل بنكي أو USSD. لا نرى بيانات بطاقتك أبدًا.",
    perks: "إجابات خبيرة عن العملات وDeFi والاحتيال · فحص الشركات مثل CBEX · أسعار وأخبار مباشرة · على واتساب والموقع",
    doneOk: "تم استلام الدفع ✓ GOAT AI مفعّل حتى {date}.", donePending: "جارٍ تأكيد الدفع…",
    doneFail: "لم نتمكن من تأكيد هذا الدفع بعد. إذا خُصم المبلغ، راسل support@goatwatch.app مع معرّف GOAT.",
    more: "اطلب «المزيد» لبقية الإجابة.",          // NEW: shown when a long answer was cut short
    linkWa: "ربط واتساب", linkHelp: "أرسل هذه الرسالة إلى GOAT على واتساب خلال 10 دقائق. بعدها يعمل اشتراكك في المكانين.", linkOpen: "افتح واتساب", linked: "تم ربط واتساب ✓", // NEW: link WhatsApp
    attach: "أضف لقطة شاشة", shot: "لقطة شاشة", badImage: "تعذّرت قراءة هذه الصورة. جرّب لقطة شاشة أخرى.", // NEW: screenshots in the chat
    agreePre: "بالدفع، فإنك توافق على", agreeTerms: "شروط الاستخدام (بما فيها الاسترداد)", agreeAnd: "و", agreePrivacy: "سياسة الخصوصية", // NEW: pay-page consent line
    active: "GOAT AI مفعّل", planWeek: "الاشتراك الأسبوعي", planMonth: "الاشتراك الشهري", planPass: "اشتراكك", left: "متبقٍ {n} أيام · حتى {date}", left1: "اليوم الأخير · حتى {date}", upTitle: "انتقل إلى الاشتراك الشهري", upSub: "{price} لمدة 30 يومًا، أرخص من الاشتراكات الأسبوعية. تُضاف الأيام الجديدة إلى الأيام المتبقية لديك.", extTitle: "ابقَ محميًا: أضف 30 يومًا", extSub: "{price}، تُضاف إلى الأيام المتبقية لديك.", upBtn: "الانتقال إلى الشهري · {price}", extBtn: "أضف 30 يومًا · {price}", askAi: "اسأل GOAT AI", payActive: "{plan} مفعّل حتى {date}. أي شراء جديد يُضاف إليه، فلا تخسر أي يوم.",  // NEW: plan status + upgrade (after paying)
    back: "العودة إلى GOAT", badInput: "تحقّق من معرّف GOAT والبريد الإلكتروني.",
  },
  hi: {
    open: "GOAT AI से पूछें", title: "GOAT AI", subtitle: "क्रिप्टो और स्कैम विशेषज्ञ",
    welcome: "नमस्ते! मैं GOAT हूं। किसी भी कॉइन, प्लेटफ़ॉर्म या क्रिप्टो विषय के बारे में, या इस साइट को इस्तेमाल करने के बारे में पूछें।",
    placeholder: "क्रिप्टो के बारे में कुछ भी पूछें…", send: "भेजें", thinking: "GOAT सोच रहा है…",
    error: "कुछ गलत हो गया। कृपया फिर कोशिश करें।", close: "चैट बंद करें",
    loginTitle: "GOAT AI से चैट करने के लिए लॉग इन करें। पहली 10 चैट मुफ़्त हैं।", login: "लॉग इन", signup: "मुफ़्त अकाउंट बनाएं",
    freeLeft: "{n} मुफ़्त चैट बाकी", activeUntil: "{date} तक सक्रिय",
    locked: "आपकी मुफ़्त चैट खत्म हो गईं। ₦500 प्रति सप्ताह से जारी रखें।", capped: "आज की सीमा पूरी हो गई। यह कल फिर शुरू होगी।",
    subscribe: "GOAT AI लें", viewCheck: "पूरी जांच देखें", official: "आधिकारिक", copycat: "संभावित नकल",
    disclaimer: "वित्तीय सलाह नहीं।",
    payTitle: "GOAT AI लें", paySub: "आपका क्रिप्टो और स्कैम विशेषज्ञ, WhatsApp और goatwatch.app पर।",
    goatId: "GOAT ID", goatIdHelp: "अपनी ID पाने के लिए GOAT WhatsApp बॉट को subscribe भेजें, या भरने के लिए लॉग इन करें।",
    email: "ईमेल (रसीद के लिए)", week: "7 दिन", month: "30 दिन", pay: "{price} भुगतान करें",
    secure: "Paystack द्वारा सुरक्षित भुगतान: कार्ड, बैंक ट्रांसफर या USSD। हम आपके कार्ड की जानकारी कभी नहीं देखते।",
    perks: "कॉइन, DeFi और स्कैम पर विशेषज्ञ जवाब · CBEX जैसे प्लेटफ़ॉर्म की कंपनी जांच · लाइव कीमतें और खबरें · WhatsApp और वेबसाइट दोनों पर",
    doneOk: "भुगतान मिल गया ✓ GOAT AI {date} तक सक्रिय है।", donePending: "आपका भुगतान कन्फ़र्म हो रहा है…",
    doneFail: "हम अभी यह भुगतान कन्फ़र्म नहीं कर सके। अगर पैसे कटे हैं, तो अपनी GOAT ID के साथ support@goatwatch.app पर ईमेल करें।",
    more: "बाकी के लिए \"more\" पूछें।",          // NEW: shown when a long answer was cut short
    linkWa: "WhatsApp लिंक करें", linkHelp: "यह मैसेज 10 मिनट के अंदर WhatsApp पर GOAT को भेजें। फिर आपका पास दोनों जगह चलेगा।", linkOpen: "WhatsApp खोलें", linked: "WhatsApp लिंक है ✓", // NEW: link WhatsApp
    attach: "स्क्रीनशॉट जोड़ें", shot: "स्क्रीनशॉट", badImage: "यह तस्वीर पढ़ी नहीं जा सकी। कोई दूसरा स्क्रीनशॉट आज़माएँ।", // NEW: screenshots in the chat
    agreePre: "भुगतान करके आप हमारी", agreeTerms: "उपयोग की शर्तों (रिफ़ंड सहित)", agreeAnd: "और", agreePrivacy: "गोपनीयता नीति से सहमत होते हैं", // NEW: pay-page consent line
    active: "GOAT AI चालू है", planWeek: "साप्ताहिक पास", planMonth: "मासिक पास", planPass: "आपका पास", left: "{n} दिन बाकी · {date} तक", left1: "आखिरी दिन · {date} तक", upTitle: "मासिक पास लें", upSub: "30 दिनों के लिए {price}, साप्ताहिक पास से सस्ता। नए दिन आपके बचे हुए दिनों में जुड़ जाते हैं।", extTitle: "सुरक्षित रहें: 30 दिन और जोड़ें", extSub: "{price}, आपके बचे हुए दिनों में जुड़ जाएंगे।", upBtn: "मासिक लें · {price}", extBtn: "30 दिन जोड़ें · {price}", askAi: "GOAT AI से पूछें", payActive: "आपका {plan} {date} तक चालू है। अभी जो भी खरीदेंगे वह जुड़ जाएगा, कोई दिन नहीं गंवाएंगे।",  // NEW: plan status + upgrade (after paying)
    back: "GOAT पर वापस जाएं", badInput: "अपनी GOAT ID और ईमेल जांचें।",
  },
  fa: {
    open: "از GOAT AI بپرسید", title: "GOAT AI", subtitle: "متخصص رمزارز و کلاهبرداری",
    welcome: "سلام! من GOAT هستم. درباره هر کوین، پلتفرم یا موضوع رمزارزی، یا نحوه استفاده از این سایت بپرسید.",
    placeholder: "هر سؤالی درباره رمزارز بپرسید…", send: "ارسال", thinking: "GOAT در حال فکر کردن است…",
    error: "مشکلی پیش آمد. دوباره امتحان کنید.", close: "بستن گفتگو",
    loginTitle: "برای گفتگو با GOAT AI وارد شوید. ۱۰ گفتگوی اول رایگان است.", login: "ورود", signup: "ساخت حساب رایگان",
    freeLeft: "{n} گفتگوی رایگان باقی مانده", activeUntil: "فعال تا {date}",
    locked: "گفتگوهای رایگان شما تمام شد. از ۵۰۰ نایرا در هفته ادامه دهید.", capped: "به سقف امروز رسیدید. فردا دوباره فعال می‌شود.",
    subscribe: "دریافت GOAT AI", viewCheck: "مشاهده بررسی کامل", official: "رسمی", copycat: "احتمالاً تقلبی",
    disclaimer: "توصیه مالی نیست.",
    payTitle: "دریافت GOAT AI", paySub: "متخصص رمزارز و کلاهبرداری شما، در واتساپ و goatwatch.app.",
    goatId: "شناسه GOAT", goatIdHelp: "برای دریافت شناسه، «اشتراک» را به ربات واتساپ GOAT بفرستید، یا وارد شوید تا خودکار پر شود.",
    email: "ایمیل (برای رسید)", week: "۷ روز", month: "۳۰ روز", pay: "پرداخت {price}",
    secure: "پرداخت امن با Paystack: کارت، انتقال بانکی یا USSD. ما هرگز اطلاعات کارت شما را نمی‌بینیم.",
    perks: "پاسخ‌های تخصصی درباره کوین‌ها، DeFi و کلاهبرداری · بررسی شرکت‌هایی مثل CBEX · قیمت و اخبار زنده · در واتساپ و سایت",
    doneOk: "پرداخت دریافت شد ✓ GOAT AI تا {date} فعال است.", donePending: "در حال تأیید پرداخت…",
    doneFail: "هنوز نتوانستیم این پرداخت را تأیید کنیم. اگر مبلغ کسر شده، با شناسه GOAT به support@goatwatch.app ایمیل بزنید.",
    more: "برای ادامه «بیشتر» را بپرسید.",          // NEW: shown when a long answer was cut short
    linkWa: "اتصال واتس‌اپ", linkHelp: "این پیام را ظرف ۱۰ دقیقه در واتس‌اپ برای GOAT بفرستید. بعد اشتراک شما در هر دو جا کار می‌کند.", linkOpen: "باز کردن واتس‌اپ", linked: "واتس‌اپ متصل است ✓", // NEW: link WhatsApp
    attach: "افزودن اسکرین‌شات", shot: "اسکرین‌شات", badImage: "این تصویر خوانده نشد. اسکرین‌شات دیگری امتحان کنید.", // NEW: screenshots in the chat
    agreePre: "با پرداخت، با", agreeTerms: "شرایط استفاده (شامل بازپرداخت)", agreeAnd: "و", agreePrivacy: "سیاست حریم خصوصی ما موافقت می‌کنید", // NEW: pay-page consent line
    active: "GOAT AI فعال است", planWeek: "اشتراک هفتگی", planMonth: "اشتراک ماهانه", planPass: "اشتراک شما", left: "{n} روز باقی‌مانده · تا {date}", left1: "روز آخر · تا {date}", upTitle: "به اشتراک ماهانه ارتقا دهید", upSub: "{price} برای ۳۰ روز، ارزان‌تر از اشتراک‌های هفتگی. روزهای جدید به روزهای باقی‌مانده شما اضافه می‌شوند.", extTitle: "محافظت را ادامه دهید: ۳۰ روز اضافه کنید", extSub: "{price}، به روزهای باقی‌مانده شما اضافه می‌شود.", upBtn: "ارتقا به ماهانه · {price}", extBtn: "افزودن ۳۰ روز · {price}", askAi: "از GOAT AI بپرسید", payActive: "{plan} شما تا {date} فعال است. هر خرید جدید اضافه می‌شود، پس هیچ روزی را از دست نمی‌دهید.",  // NEW: plan status + upgrade (after paying)
    back: "بازگشت به GOAT", badInput: "شناسه GOAT و ایمیل را بررسی کنید.",
  },
  ha: {
    open: "Tambayi GOAT AI", title: "GOAT AI", subtitle: "Ƙwararre a crypto da zamba",
    welcome: "Sannu! Ni ne GOAT. Tambaye ni game da kowane coin, dandali ko batun crypto, ko yadda ake amfani da wannan shafin.",
    placeholder: "Tambayi komai game da crypto…", send: "Aika", thinking: "GOAT yana tunani…",
    error: "Wani abu ya faru. Sake gwadawa.", close: "Rufe hira",
    loginTitle: "Shiga don yin hira da GOAT AI. Hirarraki 10 na farko kyauta ne.", login: "Shiga", signup: "Ƙirƙiri asusu kyauta",
    freeLeft: "Saura hirarraki {n} kyauta", activeUntil: "Yana aiki har zuwa {date}",
    locked: "Ka yi amfani da hirarrakinka kyauta. Ci gaba daga ₦500 a mako.", capped: "Ka kai iyakar yau. Za ta sake farawa gobe.",
    subscribe: "Samu GOAT AI", viewCheck: "Duba cikakken bincike", official: "Na asali", copycat: "Mai yiwuwa kwaikwayo ne",
    disclaimer: "Ba shawarar kuɗi ba ne.",
    payTitle: "Samu GOAT AI", paySub: "Ƙwararrenka a crypto da zamba, a WhatsApp da goatwatch.app.",
    goatId: "GOAT ID", goatIdHelp: "Aika subscribe ga bot ɗin GOAT na WhatsApp don samun naka, ko ka shiga don a cike shi.",
    email: "Imel (don rasidi)", week: "Kwanaki 7", month: "Kwanaki 30", pay: "Biya {price}",
    secure: "Biyan kuɗi lafiya ta Paystack: kati, tura kuɗi a banki ko USSD. Ba ma ganin bayanan katinka.",
    perks: "Amsoshin ƙwararru kan coins, DeFi da zamba · Binciken kamfanoni kamar CBEX · Farashi da labarai kai tsaye · A WhatsApp da shafin yanar gizo",
    doneOk: "An karɓi kuɗi ✓ GOAT AI yana aiki har zuwa {date}.", donePending: "Ana tabbatar da biyanka…",
    doneFail: "Ba mu iya tabbatar da wannan biyan ba tukuna. Idan an cire kuɗi, aika imel zuwa support@goatwatch.app tare da GOAT ID ɗinka.",
    more: "Tambayi \"more\" don sauran.",          // NEW: shown when a long answer was cut short
    linkWa: "Haɗa WhatsApp", linkHelp: "Aika wannan saƙo ga GOAT a WhatsApp cikin mintuna 10. Daga nan biyanka zai yi aiki a wurare biyun.", linkOpen: "Buɗe WhatsApp", linked: "An haɗa WhatsApp ✓", // NEW: link WhatsApp
    attach: "Ƙara hoton allo", shot: "Hoton allo", badImage: "Ba a iya karanta wannan hoton ba. Gwada wani hoton allo.", // NEW: screenshots in the chat
    agreePre: "Ta biya, ka amince da", agreeTerms: "Sharuɗɗan Amfani (har da mayar da kuɗi)", agreeAnd: "da", agreePrivacy: "Manufar Sirri", // NEW: pay-page consent line
    active: "GOAT AI yana aiki", planWeek: "Fas na mako", planMonth: "Fas na wata", planPass: "Fas ɗinka", left: "Saura kwanaki {n} · har zuwa {date}", left1: "Rana ta ƙarshe · har zuwa {date}", upTitle: "Koma kan fas na wata", upSub: "{price} na kwanaki 30, ya fi fas na mako arha. Sababbin kwanakin za a ƙara su kan sauran kwanakinka.", extTitle: "Ci gaba da kariya: ƙara kwanaki 30", extSub: "{price}, za a ƙara su kan sauran kwanakinka.", upBtn: "Koma na wata · {price}", extBtn: "Ƙara kwanaki 30 · {price}", askAi: "Tambayi GOAT AI", payActive: "{plan} ɗinka yana aiki har zuwa {date}. Duk abin da ka saya yanzu za a ƙara shi, ba za ka rasa rana ba.",  // NEW: plan status + upgrade (after paying)
    back: "Koma GOAT", badInput: "Duba GOAT ID da imel ɗinka.",
  },
  yo: {
    open: "Béèrè lọ́wọ́ GOAT AI", title: "GOAT AI", subtitle: "Amòye crypto àti jìbìtì",
    welcome: "Báwo! Èmi ni GOAT. Béèrè nípa coin èyíkéyìí, pèpéle tàbí kókó crypto, tàbí bí a ṣe ń lo ojú-òpó yìí.",
    placeholder: "Béèrè ohunkóhun nípa crypto…", send: "Fi ránṣẹ́", thinking: "GOAT ń ronú…",
    error: "Nǹkan kan ṣẹlẹ̀. Jọ̀wọ́ tún gbìyànjú.", close: "Pa ìjíròrò",
    loginTitle: "Wọlé láti bá GOAT AI sọ̀rọ̀. Ìjíròrò 10 àkọ́kọ́ jẹ́ ọ̀fẹ́.", login: "Wọlé", signup: "Ṣẹ̀dá àkáǹtì ọ̀fẹ́",
    freeLeft: "Ìjíròrò ọ̀fẹ́ {n} ló kù", activeUntil: "Ó ń ṣiṣẹ́ títí di {date}",
    locked: "O ti lo ìjíròrò ọ̀fẹ́ rẹ. Máa bá a lọ láti ₦500 lọ́sẹ̀.", capped: "O ti dé òpin tòní. Yóò tún bẹ̀rẹ̀ lọ́la.",
    subscribe: "Gba GOAT AI", viewCheck: "Wo àyẹ̀wò kíkún", official: "Ojúlówó", copycat: "Ó lè jẹ́ ayédèrú",
    disclaimer: "Kì í ṣe ìmọ̀ràn owó.",
    payTitle: "Gba GOAT AI", paySub: "Amòye crypto àti jìbìtì rẹ, lórí WhatsApp àti goatwatch.app.",
    goatId: "GOAT ID", goatIdHelp: "Fi subscribe ránṣẹ́ sí bot WhatsApp GOAT láti gba tìrẹ, tàbí wọlé kí ó kún fúnra rẹ̀.",
    email: "Ímeèlì (fún ìwé-ẹ̀rí ìsanwó)", week: "Ọjọ́ 7", month: "Ọjọ́ 30", pay: "San {price}",
    secure: "Ìsanwó tó láàbò nípasẹ̀ Paystack: káàdì, bank transfer tàbí USSD. A kì í rí àlàyé káàdì rẹ.",
    perks: "Ìdáhùn amòye lórí coin, DeFi àti jìbìtì · Àyẹ̀wò ilé-iṣẹ́ bí CBEX · Iye owó àti ìròyìn lójú ẹsẹ̀ · Lórí WhatsApp àti ojú-òpó wẹ́ẹ̀bù",
    doneOk: "A ti gba ìsanwó ✓ GOAT AI ń ṣiṣẹ́ títí di {date}.", donePending: "À ń jẹ́rìí ìsanwó rẹ…",
    doneFail: "A kò tíì lè jẹ́rìí ìsanwó yìí. Bí wọ́n bá ti yọ owó, kọ ímeèlì sí support@goatwatch.app pẹ̀lú GOAT ID rẹ.",
    more: "Béèrè \"more\" fún ìyókù.",          // NEW: shown when a long answer was cut short
    linkWa: "So WhatsApp pọ̀", linkHelp: "Fi ọ̀rọ̀ yìí ránṣẹ́ sí GOAT lórí WhatsApp láàárín ìṣẹ́jú 10. Lẹ́yìn náà ìwé-àṣẹ rẹ máa ṣiṣẹ́ ní ibi méjèèjì.", linkOpen: "Ṣí WhatsApp", linked: "A ti so WhatsApp pọ̀ ✓", // NEW: link WhatsApp
    attach: "Fi àwòrán ojú-iboju kún un", shot: "Àwòrán ojú-iboju", badImage: "A kò lè ka àwòrán yìí. Gbìyànjú àwòrán míràn.", // NEW: screenshots in the chat
    agreePre: "Nípa sísanwó, o gbà sí", agreeTerms: "Àwọn Òfin Lílò (pẹ̀lú ìdápadà owó)", agreeAnd: "àti", agreePrivacy: "Ìlànà Àṣírí wa", // NEW: pay-page consent line
    active: "GOAT AI ń ṣiṣẹ́", planWeek: "Ìwé ìwọlé ọ̀sẹ̀", planMonth: "Ìwé ìwọlé oṣù", planPass: "Ìwé ìwọlé rẹ", left: "Ọjọ́ {n} ló kù · títí di {date}", left1: "Ọjọ́ tó kẹ́yìn · títí di {date}", upTitle: "Gbé e sókè sí ti oṣù", upSub: "{price} fún ọjọ́ 30, ó dín owó ju ti ọ̀sẹ̀ lọ. A ó fi àwọn ọjọ́ tuntun kún àwọn ọjọ́ tó kù fún ọ.", extTitle: "Máa wà ní ààbò: fi ọjọ́ 30 kún un", extSub: "{price}, a ó fi kún àwọn ọjọ́ tó kù fún ọ.", upBtn: "Lọ sí ti oṣù · {price}", extBtn: "Fi ọjọ́ 30 kún un · {price}", askAi: "Bi GOAT AI", payActive: "{plan} rẹ ń ṣiṣẹ́ títí di {date}. Ohunkóhun tí o bá rà báyìí a ó fi kún un, o kò ní pàdánù ọjọ́ kankan.",  // NEW: plan status + upgrade (after paying)
    back: "Padà sí GOAT", badInput: "Ṣàyẹ̀wò GOAT ID àti ímeèlì rẹ.",
  },
  ig: {
    open: "Jụọ GOAT AI", title: "GOAT AI", subtitle: "Ọkachamara crypto na aghụghọ",
    welcome: "Ndewo! Abụ m GOAT. Jụọ m gbasara coin ọ bụla, ikpo okwu ma ọ bụ isiokwu crypto, ma ọ bụ otu esi eji saịtị a.",
    placeholder: "Jụọ ihe ọ bụla gbasara crypto…", send: "Zipu", thinking: "GOAT na-eche echiche…",
    error: "Ihe adịghị mma mere. Biko nwaa ọzọ.", close: "Mechie mkparịta ụka",
    loginTitle: "Banye ka gị na GOAT AI kparịta ụka. Mkparịta ụka 10 mbụ bụ n'efu.", login: "Banye", signup: "Mepụta akaụntụ n'efu",
    freeLeft: "Mkparịta ụka {n} n'efu fọdụrụ", activeUntil: "Na-arụ ọrụ ruo {date}",
    locked: "Ị jirila mkparịta ụka n'efu gị. Gaa n'ihu site na ₦500 kwa izu.", capped: "Ị ruola oke taa. Ọ ga-amalite ọzọ echi.",
    subscribe: "Nweta GOAT AI", viewCheck: "Lee nyocha zuru ezu", official: "Nke ezi", copycat: "Enwere ike ịbụ oyiri",
    disclaimer: "Ọ bụghị ndụmọdụ ego.",
    payTitle: "Nweta GOAT AI", paySub: "Ọkachamara crypto na aghụghọ gị, na WhatsApp na goatwatch.app.",
    goatId: "GOAT ID", goatIdHelp: "Zipu subscribe na bot WhatsApp GOAT iji nweta nke gị, ma ọ bụ banye ka o jupụta onwe ya.",
    email: "Email (maka akwụkwọ ịkwụ ụgwọ)", week: "Ụbọchị 7", month: "Ụbọchị 30", pay: "Kwụọ {price}",
    secure: "Ịkwụ ụgwọ nchekwa site na Paystack: kaadị, bank transfer ma ọ bụ USSD. Anyị anaghị ahụ nkọwa kaadị gị.",
    perks: "Azịza ọkachamara gbasara coin, DeFi na aghụghọ · Nyocha ụlọ ọrụ dịka CBEX · Ọnụ ahịa na akụkọ ozugbo · Na WhatsApp na weebụsaịtị",
    doneOk: "Anatala ụgwọ ✓ GOAT AI na-arụ ọrụ ruo {date}.", donePending: "Anyị na-akwado ịkwụ ụgwọ gị…",
    doneFail: "Anyị enwebeghị ike ịkwado ịkwụ ụgwọ a. Ọ bụrụ na ewepụrụ ego, zitere support@goatwatch.app email na GOAT ID gị.",
    more: "Jụọ \"more\" maka nke fọdụrụ.",          // NEW: shown when a long answer was cut short
    linkWa: "Jikọọ WhatsApp", linkHelp: "Ziga GOAT ozi a na WhatsApp n'ime nkeji 10. Mgbe ahụ ikike gị ga-arụ ọrụ n'ebe abụọ ahụ.", linkOpen: "Mepee WhatsApp", linked: "Ejikọọla WhatsApp ✓", // NEW: link WhatsApp
    attach: "Tinye foto ihuenyo", shot: "Foto ihuenyo", badImage: "Enweghị ike ịgụ foto a. Nwaa foto ihuenyo ọzọ.", // NEW: screenshots in the chat
    agreePre: "Site n'ịkwụ ụgwọ, ị kwenyere na", agreeTerms: "Usoro Ojiji (gụnyere nkwụghachi)", agreeAnd: "na", agreePrivacy: "Iwu Nzuzo anyị", // NEW: pay-page consent line
    active: "GOAT AI na-arụ ọrụ", planWeek: "Ikike izu", planMonth: "Ikike ọnwa", planPass: "Ikike gị", left: "Ụbọchị {n} fọdụrụ · ruo {date}", left1: "Ụbọchị ikpeazụ · ruo {date}", upTitle: "Gaa na nke ọnwa", upSub: "{price} maka ụbọchị 30, ọ dị ọnụ ala karịa nke izu. A ga-agbakwunye ụbọchị ọhụrụ n'elu ụbọchị fọdụrụ gị.", extTitle: "Nọgide na nchekwa: tinye ụbọchị 30", extSub: "{price}, a ga-agbakwunye ya n'elu ụbọchị fọdụrụ gị.", upBtn: "Gaa na nke ọnwa · {price}", extBtn: "Tinye ụbọchị 30 · {price}", askAi: "Jụọ GOAT AI", payActive: "{plan} gị na-arụ ọrụ ruo {date}. Ihe ọ bụla ị zụrụ ugbu a ga-agbakwunye, ị gaghị atụfu ụbọchị ọ bụla.",  // NEW: plan status + upgrade (after paying)
    back: "Laghachi na GOAT", badInput: "Lelee GOAT ID na email gị.",
  },
};

// a("key", lang, { n: 3 }) -> the text in that language (English if missing), with {n} etc. filled in
export function a(key, lang, vars) {
  const text = AI[lang]?.[key] ?? AI.en[key] ?? key;
  return vars ? text.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? "")) : text;
}
