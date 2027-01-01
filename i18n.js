// ============================================================
//  TEXTES DU SITE EN 3 LANGUES (portugais, français, anglais)
//  Pour modifier un texte : changez-le dans les 3 langues.
//  Dans les pages HTML, un élément avec data-i18n="cle" reçoit le texte "cle".
// ============================================================
const LANGUES = ["pt", "fr", "en"];

const TEXTES = {
  pt: {
    "meta.titre": "Martins Event — Aluguer de carros clássicos para casamentos e eventos no Porto",
    "meta.desc": "Aluguer de carros clássicos com motorista para casamentos, batizados, aniversários e eventos no Porto e arredores (Penafiel, Paredes, Marco de Canaveses): Volkswagen Carocha de 1962, Mercedes-Benz 220 S, Volkswagen Pão de Forma T1 e Volkswagen Iltis.",
    "nav.menu": "Abrir o menu",
    "nav.carros": "Os nossos carros",
    "nav.como": "Como funciona",
    "nav.preco": "Preço",
    "nav.faq": "Perguntas",
    "nav.reservar": "Reservar",

    "hero.eyebrow": "Casamentos · Batizados · Eventos",
    "hero.titre": "Chegue com elegância<br>no dia mais importante",
    "hero.lead": "Quatro carros clássicos cheios de charme, conduzidos pelo nosso motorista. Para que cada chegada se torne uma recordação.",
    "hero.devis": "Pedir orçamento",
    "hero.voir": "Ver os carros",

    "atout1.t": "Motorista incluído",
    "atout1.d": "Aproveite o dia, nós conduzimos",
    "atout2.t": "Carros com carácter",
    "atout2.d": "Carocha de 1962, Mercedes 220 S, Pão de Forma T1, Iltis",
    "atout3.t": "Porto e arredores",
    "atout3.d": "Penafiel, Paredes, Marco de Canaveses… e mais longe sob consulta",

    "frota.titre": "A nossa frota",
    "frota.intro": "Quatro carros clássicos cuidadosamente mantidos, cada um com o seu carácter.",

    "como.titre": "Como funciona",
    "como.intro": "Reservar o seu carro é simples, em três passos.",
    "como.1.t": "Escolha o carro",
    "como.1.d": "Escolha o seu carro preferido e as opções: música, DJ ou decoração.",
    "como.2.t": "Receba o orçamento",
    "como.2.d": "Confirmamos a disponibilidade para a sua data e enviamos-lhe um orçamento consoante a distância.",
    "como.3.t": "Reserve com um sinal",
    "como.3.d": "A reserva fica confirmada com o pagamento do sinal, reembolsável até 14 dias antes do evento.",

    "preco.titre": "O nosso preço",
    "preco.intro": "Servimos o Porto e arredores. O preço é calculado consoante a distância do seu evento.",
    "preco.carte": "Dia completo com motorista",
    "preco.prix": "Sob consulta",
    "preco.l1": "Carro à sua disposição durante o dia",
    "preco.l2": "Porto, Penafiel, Paredes, Marco de Canaveses e arredores",
    "preco.l3": "Motorista incluído",
    "preco.l4": "À escolha: Carocha, Mercedes 220 S, Pão de Forma T1 ou Iltis",
    "preco.l5": "Música a bordo no Mercedes e no Pão de Forma",
    "preco.l6": "Opções: DJ e decoração do carro",

    "res.titre": "Pedido de reserva",
    "res.intro": "Indique a data e o local: confirmamos a disponibilidade e enviamos-lhe o orçamento.",
    "res.nom": "Nome *",
    "res.email": "E-mail *",
    "res.tel": "Telefone *",
    "res.date": "Data do evento *",
    "res.evenement": "Tipo de evento",
    "res.ev.casamento": "Casamento",
    "res.ev.batizado": "Batizado",
    "res.ev.aniversario": "Aniversário",
    "res.ev.festa": "Festa / gala",
    "res.ev.foto": "Filmagem / sessão fotográfica",
    "res.ev.outro": "Outro",
    "res.voiture": "Carro pretendido",
    "res.sanspref": "Sem preferência",
    "res.options": "Opções para o seu carro",
    "opt.musique": "♪ Com música",
    "opt.musique.d": "Sistema de som a bordo, com a sua playlist",
    "opt.musique.non": "Indisponível neste carro",
    "opt.dj": "🎧 Com DJ",
    "opt.dj.d": "Um DJ para animar o seu evento",
    "opt.deco": "💐 Com decoração",
    "opt.deco.d": "Fitas e flores no carro",
    "res.options.note": "Preço das opções incluído no orçamento.",
    "res.lieu": "Local do evento (cidade / morada) *",
    "res.message": "A sua mensagem",
    "res.message.ph": "Horários, número de trajetos, igreja, quinta…",
    "res.consent": "Os seus dados são usados apenas para responder ao seu pedido. Saiba mais na nossa <a href=\"termos.html#privacidade\">política de privacidade</a>.",
    "res.envoyer": "Enviar pedido",
    "res.erreur": "Por favor, preencha corretamente os campos assinalados com *.",
    "res.ok": "Obrigado! O seu e-mail vai abrir com o pedido já preenchido. Responderemos com a maior brevidade.",

    "faq.titre": "Perguntas frequentes",
    "faq.1.q": "Como faço uma reserva?",
    "faq.1.r": "Preencha o formulário de pedido de reserva ou contacte-nos por WhatsApp, telefone ou e-mail. Confirmamos a disponibilidade do carro para a sua data e enviamos-lhe o orçamento. A reserva fica confirmada após o pagamento do sinal.",
    "faq.2.q": "É pedido um sinal?",
    "faq.2.r": "Sim, para garantir a sua data é pedido um sinal no momento da reserva.",
    "faq.3.q": "E se tiver de cancelar?",
    "faq.3.r": "O sinal é reembolsado se o cancelamento for feito pelo menos 14 dias antes do evento. Depois desse prazo, o sinal não é reembolsável.",
    "faq.4.q": "Como é calculado o preço?",
    "faq.4.r": "O preço inclui o carro e o motorista e depende sobretudo da distância a percorrer até ao local do seu evento. Indique-nos a data e o local e enviamos-lhe um orçamento personalizado.",
    "faq.5.q": "Onde estão disponíveis?",
    "faq.5.r": "Servimos o Porto e arredores, nomeadamente Penafiel, Paredes e Marco de Canaveses. O seu evento é mais longe? Contacte-nos para confirmarmos: nada é impossível!",
    "faq.6.q": "Quantas pessoas cabem em cada carro?",
    "faq.6.r": "O Volkswagen Carocha tem 4 lugares, o Mercedes-Benz 220 S tem 5 lugares, o Volkswagen Pão de Forma T1 tem 9 lugares, ideal para os padrinhos ou a família, e o Volkswagen Iltis tem 4 lugares.",
    "faq.7.q": "Posso alugar o carro sem motorista?",
    "faq.7.r": "Não, os nossos carros são alugados sempre com motorista, para o seu conforto e segurança.",
    "faq.8.q": "Posso escolher a música?",
    "faq.8.r": "Sim! O Mercedes-Benz 220 S e o Pão de Forma T1 têm sistema de som integrado: basta trazer a sua música.",
    "faq.9.q": "Com quanta antecedência devo reservar?",
    "faq.9.r": "Quanto mais cedo, melhor: os sábados de primavera e verão são as datas mais procuradas para casamentos.",

    "foot.slogan": "Aluguer de carros clássicos com motorista para os seus eventos.",
    "foot.contact": "Contacto",
    "foot.suivre": "Siga-nos",
    "foot.zone": "Zona de atuação",
    "foot.zone.d": "Porto e arredores:<br>Penafiel, Paredes, Marco de Canaveses",
    "foot.zone.loin": "Mais longe? Contacte-nos, nada é impossível!",
    "foot.termos": "Termos e condições",
    "foot.privacidade": "Política de privacidade",
    "foot.reclamacoes": "Livro de Reclamações",

    "wa.label": "Fale connosco no WhatsApp",
    "wa.message": "Olá Martins Event! Gostaria de pedir um orçamento para um evento.",

    "car.lugares": "lugares",
    "car.som": "♪ Sistema de som integrado",
    "car.prix": "Sob consulta",
    "car.reserver": "Reservar",
    "car.breve": "Fotos em breve",
    "car.video": "▶ Vídeo",
    "car.photo": "foto",
    "car.prec": "Foto anterior",
    "car.suiv": "Foto seguinte",

    "mail.sujet": "Pedido de reserva",
    "mail.nom": "Nome", "mail.tel": "Telefone", "mail.date": "Data", "mail.evenement": "Evento",
    "mail.voiture": "Carro", "mail.options": "Opções", "mail.lieu": "Local", "mail.langue": "Língua do cliente",

    "termos.titre": "Termos e condições e política de privacidade",
    "termos.retour": "← Voltar ao site",
  },

  fr: {
    "meta.titre": "Martins Event — Location de voitures anciennes pour mariages et événements à Porto",
    "meta.desc": "Location de voitures anciennes avec chauffeur pour mariages, baptêmes, anniversaires et événements à Porto et ses environs (Penafiel, Paredes, Marco de Canaveses) : Volkswagen Coccinelle de 1962, Mercedes-Benz 220 S, Combi Volkswagen T1 et Volkswagen Iltis.",
    "nav.menu": "Ouvrir le menu",
    "nav.carros": "Nos voitures",
    "nav.como": "Comment ça marche",
    "nav.preco": "Tarif",
    "nav.faq": "Questions",
    "nav.reservar": "Réserver",

    "hero.eyebrow": "Mariages · Baptêmes · Événements",
    "hero.titre": "Arrivez avec élégance<br>le jour le plus important",
    "hero.lead": "Quatre voitures anciennes pleines de charme, conduites par notre chauffeur. Pour que chaque arrivée devienne un souvenir.",
    "hero.devis": "Demander un devis",
    "hero.voir": "Voir les voitures",

    "atout1.t": "Chauffeur inclus",
    "atout1.d": "Profitez de la journée, nous conduisons",
    "atout2.t": "Des voitures de caractère",
    "atout2.d": "Coccinelle de 1962, Mercedes 220 S, Combi T1, Iltis",
    "atout3.t": "Porto et ses environs",
    "atout3.d": "Penafiel, Paredes, Marco de Canaveses… et plus loin sur demande",

    "frota.titre": "Notre flotte",
    "frota.intro": "Quatre voitures anciennes soigneusement entretenues, chacune avec son caractère.",

    "como.titre": "Comment ça marche",
    "como.intro": "Réserver votre voiture est simple, en trois étapes.",
    "como.1.t": "Choisissez la voiture",
    "como.1.d": "Choisissez votre voiture préférée et vos options : musique, DJ ou décoration.",
    "como.2.t": "Recevez le devis",
    "como.2.d": "Nous confirmons la disponibilité à votre date et vous envoyons un devis selon la distance.",
    "como.3.t": "Réservez avec un acompte",
    "como.3.d": "La réservation est confirmée par le versement d'un acompte, remboursable jusqu'à 14 jours avant l'événement.",

    "preco.titre": "Notre tarif",
    "preco.intro": "Nous intervenons à Porto et dans ses environs. Le prix est calculé selon la distance jusqu'à votre événement.",
    "preco.carte": "Journée complète avec chauffeur",
    "preco.prix": "Sur devis",
    "preco.l1": "La voiture à votre disposition pour la journée",
    "preco.l2": "Porto, Penafiel, Paredes, Marco de Canaveses et environs",
    "preco.l3": "Chauffeur inclus",
    "preco.l4": "Au choix : Coccinelle, Mercedes 220 S, Combi T1 ou Iltis",
    "preco.l5": "Musique à bord dans la Mercedes et le Combi",
    "preco.l6": "Options : DJ et décoration de la voiture",

    "res.titre": "Demande de réservation",
    "res.intro": "Indiquez la date et le lieu : nous confirmons la disponibilité et vous envoyons le devis.",
    "res.nom": "Nom *",
    "res.email": "E-mail *",
    "res.tel": "Téléphone *",
    "res.date": "Date de l'événement *",
    "res.evenement": "Type d'événement",
    "res.ev.casamento": "Mariage",
    "res.ev.batizado": "Baptême",
    "res.ev.aniversario": "Anniversaire",
    "res.ev.festa": "Fête / gala",
    "res.ev.foto": "Tournage / séance photo",
    "res.ev.outro": "Autre",
    "res.voiture": "Voiture souhaitée",
    "res.sanspref": "Pas de préférence",
    "res.options": "Options pour votre voiture",
    "opt.musique": "♪ Avec musique",
    "opt.musique.d": "Système de son à bord, avec votre playlist",
    "opt.musique.non": "Non disponible pour cette voiture",
    "opt.dj": "🎧 Avec DJ",
    "opt.dj.d": "Un DJ pour animer votre événement",
    "opt.deco": "💐 Avec décoration",
    "opt.deco.d": "Rubans et fleurs sur la voiture",
    "res.options.note": "Le prix des options est inclus dans le devis.",
    "res.lieu": "Lieu de l'événement (ville / adresse) *",
    "res.message": "Votre message",
    "res.message.ph": "Horaires, nombre de trajets, église, domaine…",
    "res.consent": "Vos données servent uniquement à répondre à votre demande. En savoir plus dans notre <a href=\"termos.html#privacidade\">politique de confidentialité</a>.",
    "res.envoyer": "Envoyer ma demande",
    "res.erreur": "Merci de remplir correctement les champs marqués d'un *.",
    "res.ok": "Merci ! Votre messagerie va s'ouvrir avec la demande déjà remplie. Nous vous répondrons au plus vite.",

    "faq.titre": "Questions fréquentes",
    "faq.1.q": "Comment réserver ?",
    "faq.1.r": "Remplissez le formulaire de demande de réservation ou contactez-nous par WhatsApp, téléphone ou e-mail. Nous confirmons la disponibilité de la voiture à votre date et vous envoyons le devis. La réservation est confirmée après le versement de l'acompte.",
    "faq.2.q": "Un acompte est-il demandé ?",
    "faq.2.r": "Oui, un acompte est demandé au moment de la réservation pour bloquer votre date.",
    "faq.3.q": "Et si je dois annuler ?",
    "faq.3.r": "L'acompte est remboursé si l'annulation a lieu au moins 14 jours avant l'événement. Passé ce délai, l'acompte n'est pas remboursable.",
    "faq.4.q": "Comment le prix est-il calculé ?",
    "faq.4.r": "Le prix comprend la voiture et le chauffeur, et dépend surtout de la distance jusqu'au lieu de votre événement. Indiquez-nous la date et le lieu, et nous vous envoyons un devis personnalisé.",
    "faq.5.q": "Où intervenez-vous ?",
    "faq.5.r": "Nous intervenons à Porto et dans ses environs, notamment à Penafiel, Paredes et Marco de Canaveses. Votre événement est plus loin ? Contactez-nous pour confirmation : rien n'est impossible !",
    "faq.6.q": "Combien de personnes par voiture ?",
    "faq.6.r": "La Volkswagen Coccinelle a 4 places, la Mercedes-Benz 220 S 5 places, le Combi Volkswagen T1 9 places, idéal pour les témoins ou la famille, et la Volkswagen Iltis 4 places.",
    "faq.7.q": "Peut-on louer la voiture sans chauffeur ?",
    "faq.7.r": "Non, nos voitures sont toujours louées avec chauffeur, pour votre confort et votre sécurité.",
    "faq.8.q": "Peut-on choisir la musique ?",
    "faq.8.r": "Oui ! La Mercedes-Benz 220 S et le Combi T1 ont un système de son intégré : il suffit d'apporter votre musique.",
    "faq.9.q": "Combien de temps à l'avance faut-il réserver ?",
    "faq.9.r": "Le plus tôt possible : les samedis de printemps et d'été sont les dates les plus demandées pour les mariages.",

    "foot.slogan": "Location de voitures anciennes avec chauffeur pour vos événements.",
    "foot.contact": "Contact",
    "foot.suivre": "Suivez-nous",
    "foot.zone": "Zone d'intervention",
    "foot.zone.d": "Porto et ses environs :<br>Penafiel, Paredes, Marco de Canaveses",
    "foot.zone.loin": "Plus loin ? Contactez-nous, rien n'est impossible !",
    "foot.termos": "Conditions générales",
    "foot.privacidade": "Politique de confidentialité",
    "foot.reclamacoes": "Livre de réclamations",

    "wa.label": "Écrivez-nous sur WhatsApp",
    "wa.message": "Bonjour Martins Event ! Je souhaiterais un devis pour un événement.",

    "car.lugares": "places",
    "car.som": "♪ Système de son intégré",
    "car.prix": "Sur devis",
    "car.reserver": "Réserver",
    "car.breve": "Photos bientôt",
    "car.video": "▶ Vidéo",
    "car.photo": "photo",
    "car.prec": "Photo précédente",
    "car.suiv": "Photo suivante",

    "mail.sujet": "Demande de réservation",
    "mail.nom": "Nom", "mail.tel": "Téléphone", "mail.date": "Date", "mail.evenement": "Événement",
    "mail.voiture": "Voiture", "mail.options": "Options", "mail.lieu": "Lieu", "mail.langue": "Langue du client",

    "termos.titre": "Conditions générales et politique de confidentialité",
    "termos.retour": "← Retour au site",
  },

  en: {
    "meta.titre": "Martins Event — Classic car hire for weddings and events in Porto",
    "meta.desc": "Classic car hire with driver for weddings, christenings, birthdays and events in Porto and the surrounding area (Penafiel, Paredes, Marco de Canaveses): 1962 Volkswagen Beetle, Mercedes-Benz 220 S, Volkswagen T1 Bus and Volkswagen Iltis.",
    "nav.menu": "Open menu",
    "nav.carros": "Our cars",
    "nav.como": "How it works",
    "nav.preco": "Pricing",
    "nav.faq": "FAQ",
    "nav.reservar": "Book",

    "hero.eyebrow": "Weddings · Christenings · Events",
    "hero.titre": "Arrive in style<br>on your special day",
    "hero.lead": "Four charming classic cars, driven by our chauffeur. So that every arrival becomes a memory.",
    "hero.devis": "Get a quote",
    "hero.voir": "See the cars",

    "atout1.t": "Driver included",
    "atout1.d": "Enjoy your day, we'll do the driving",
    "atout2.t": "Cars with character",
    "atout2.d": "1962 Beetle, Mercedes 220 S, T1 Bus, Iltis",
    "atout3.t": "Porto and surroundings",
    "atout3.d": "Penafiel, Paredes, Marco de Canaveses… and further on request",

    "frota.titre": "Our fleet",
    "frota.intro": "Four lovingly maintained classic cars, each with its own character.",

    "como.titre": "How it works",
    "como.intro": "Booking your car is easy, in three steps.",
    "como.1.t": "Choose your car",
    "como.1.d": "Pick your favourite car and your options: music, DJ or decoration.",
    "como.2.t": "Get your quote",
    "como.2.d": "We confirm availability for your date and send you a quote based on the distance.",
    "como.3.t": "Book with a deposit",
    "como.3.d": "Your booking is confirmed once the deposit is paid, refundable up to 14 days before the event.",

    "preco.titre": "Our pricing",
    "preco.intro": "We serve Porto and the surrounding area. The price depends on the distance to your event.",
    "preco.carte": "Full day with driver",
    "preco.prix": "On request",
    "preco.l1": "The car at your disposal for the day",
    "preco.l2": "Porto, Penafiel, Paredes, Marco de Canaveses and surroundings",
    "preco.l3": "Driver included",
    "preco.l4": "Your choice: Beetle, Mercedes 220 S, T1 Bus or Iltis",
    "preco.l5": "Music on board in the Mercedes and the T1 Bus",
    "preco.l6": "Options: DJ and car decoration",

    "res.titre": "Booking request",
    "res.intro": "Tell us the date and place: we'll confirm availability and send you a quote.",
    "res.nom": "Name *",
    "res.email": "Email *",
    "res.tel": "Phone *",
    "res.date": "Event date *",
    "res.evenement": "Type of event",
    "res.ev.casamento": "Wedding",
    "res.ev.batizado": "Christening",
    "res.ev.aniversario": "Birthday",
    "res.ev.festa": "Party / gala",
    "res.ev.foto": "Filming / photo shoot",
    "res.ev.outro": "Other",
    "res.voiture": "Preferred car",
    "res.sanspref": "No preference",
    "res.options": "Options for your car",
    "opt.musique": "♪ With music",
    "opt.musique.d": "Sound system on board, with your playlist",
    "opt.musique.non": "Not available for this car",
    "opt.dj": "🎧 With DJ",
    "opt.dj.d": "A DJ to liven up your event",
    "opt.deco": "💐 With decoration",
    "opt.deco.d": "Ribbons and flowers on the car",
    "res.options.note": "The price of the options is included in the quote.",
    "res.lieu": "Event location (town / address) *",
    "res.message": "Your message",
    "res.message.ph": "Times, number of trips, church, venue…",
    "res.consent": "Your data is only used to reply to your request. Find out more in our <a href=\"termos.html#privacidade\">privacy policy</a>.",
    "res.envoyer": "Send request",
    "res.erreur": "Please fill in the fields marked with * correctly.",
    "res.ok": "Thank you! Your email app will open with your request already filled in. We'll get back to you as soon as possible.",

    "faq.titre": "Frequently asked questions",
    "faq.1.q": "How do I book?",
    "faq.1.r": "Fill in the booking request form or contact us by WhatsApp, phone or email. We'll confirm the car's availability for your date and send you a quote. Your booking is confirmed once the deposit is paid.",
    "faq.2.q": "Is a deposit required?",
    "faq.2.r": "Yes, a deposit is required at the time of booking to secure your date.",
    "faq.3.q": "What if I need to cancel?",
    "faq.3.r": "The deposit is refunded if you cancel at least 14 days before the event. After that, the deposit is non-refundable.",
    "faq.4.q": "How is the price calculated?",
    "faq.4.r": "The price includes the car and the driver, and mainly depends on the distance to your event. Tell us the date and place and we'll send you a personalised quote.",
    "faq.5.q": "Where do you operate?",
    "faq.5.r": "We serve Porto and the surrounding area, including Penafiel, Paredes and Marco de Canaveses. Is your event further away? Contact us to confirm: nothing is impossible!",
    "faq.6.q": "How many people fit in each car?",
    "faq.6.r": "The Volkswagen Beetle seats 4, the Mercedes-Benz 220 S seats 5, the Volkswagen T1 Bus seats 9, ideal for the bridal party or family, and the Volkswagen Iltis seats 4.",
    "faq.7.q": "Can I hire a car without a driver?",
    "faq.7.r": "No, our cars are always hired with a driver, for your comfort and safety.",
    "faq.8.q": "Can I choose the music?",
    "faq.8.r": "Yes! The Mercedes-Benz 220 S and the T1 Bus have a built-in sound system: just bring your music.",
    "faq.9.q": "How far in advance should I book?",
    "faq.9.r": "The earlier the better: spring and summer Saturdays are the most popular wedding dates.",

    "foot.slogan": "Classic car hire with driver for your events.",
    "foot.contact": "Contact",
    "foot.suivre": "Follow us",
    "foot.zone": "Service area",
    "foot.zone.d": "Porto and surroundings:<br>Penafiel, Paredes, Marco de Canaveses",
    "foot.zone.loin": "Further away? Contact us, nothing is impossible!",
    "foot.termos": "Terms and conditions",
    "foot.privacidade": "Privacy policy",
    "foot.reclamacoes": "Complaints Book",

    "wa.label": "Chat with us on WhatsApp",
    "wa.message": "Hello Martins Event! I would like a quote for an event.",

    "car.lugares": "seats",
    "car.som": "♪ Built-in sound system",
    "car.prix": "On request",
    "car.reserver": "Book",
    "car.breve": "Photos coming soon",
    "car.video": "▶ Video",
    "car.photo": "photo",
    "car.prec": "Previous photo",
    "car.suiv": "Next photo",

    "mail.sujet": "Booking request",
    "mail.nom": "Name", "mail.tel": "Phone", "mail.date": "Date", "mail.evenement": "Event",
    "mail.voiture": "Car", "mail.options": "Options", "mail.lieu": "Location", "mail.langue": "Customer language",

    "termos.titre": "Terms and conditions and privacy policy",
    "termos.retour": "← Back to the website",
  },
};

// ------------------------------------------------------------
//  Choix de la langue : ?lang=fr dans l'adresse, sinon le dernier choix
//  du visiteur, sinon la langue de son navigateur, sinon le portugais.
// ------------------------------------------------------------
function langueInitiale() {
  const url = new URLSearchParams(location.search).get("lang");
  if (LANGUES.includes(url)) return url;
  try {
    const memo = localStorage.getItem("langue");
    if (LANGUES.includes(memo)) return memo;
  } catch (e) { /* stockage indisponible */ }
  const nav = (navigator.language || "pt").slice(0, 2).toLowerCase();
  return LANGUES.includes(nav) ? nav : "pt";
}

let langue = langueInitiale();

function t(cle) {
  return (TEXTES[langue] && TEXTES[langue][cle]) ?? TEXTES.pt[cle] ?? cle;
}

function appliquerLangue(nouvelle) {
  if (nouvelle) {
    langue = nouvelle;
    try { localStorage.setItem("langue", langue); } catch (e) { /* ignoré */ }
  }
  document.documentElement.lang = { pt: "pt-PT", fr: "fr", en: "en" }[langue];
  document.querySelectorAll("[data-i18n]").forEach(el => { el.innerHTML = t(el.dataset.i18n); });
  // attributs : data-i18n-attr="placeholder:res.message.ph;aria-label:nav.menu"
  document.querySelectorAll("[data-i18n-attr]").forEach(el => {
    el.dataset.i18nAttr.split(";").forEach(paire => {
      const [attr, cle] = paire.split(":");
      el.setAttribute(attr.trim(), t(cle.trim()));
    });
  });
  // contenus réservés à une langue (pages longues comme les conditions)
  document.querySelectorAll("[data-lang]").forEach(el => { el.hidden = el.dataset.lang !== langue; });
  const titre = document.querySelector("[data-i18n-titre]");
  if (titre) document.title = t(titre.dataset.i18nTitre);
  const desc = document.querySelector('meta[name="description"][data-i18n-desc]');
  if (desc) desc.setAttribute("content", t(desc.dataset.i18nDesc));
  document.querySelectorAll(".langues button").forEach(b => {
    b.classList.toggle("actif", b.dataset.langue === langue);
    b.setAttribute("aria-pressed", b.dataset.langue === langue);
  });
  document.dispatchEvent(new CustomEvent("langue", { detail: langue }));
}

document.addEventListener("click", e => {
  const b = e.target.closest(".langues button");
  if (b) appliquerLangue(b.dataset.langue);
});
