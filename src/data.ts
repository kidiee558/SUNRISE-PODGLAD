export interface Project {
  id: string;
  title: string;
  price: string;
  description: string;
  imageUrl: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  projectDescription: string;
  opinion: string;
  imageUrl: string;
}

export const githubImages = [
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/618586300_1201805382092365_5858602494166784215_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/619108798_1199258239013746_7729559786477808267_n.jpg",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/619970708_1201067472166156_3697868370420551199_n.jpg",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/622484156_1201805485425688_1740104958801452117_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/622487135_1206024665003770_7584817373980679664_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/624737120_1205056718433898_1926732909190414250_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/624877405_1207412584864978_6336857326756118683_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/625006970_1206024821670421_3682991124799128680_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/625175228_1209866427952927_8821024707164090920_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/625500043_1207412551531648_1622526551645254231_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/628189946_1212617044344532_7106798022089267529_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/628594951_1225641329708770_16803609429064402_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/628594951_1225641613042075_5141243167681074329_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/629412313_1213332490939654_6752758432148327803_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/629565043_1214159230856980_9080310806565443986_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/629839060_1214159270856976_6120203025681267855_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/629864890_1214159177523652_3197380726813797815_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/631486225_1214159117523658_7161439437212827946_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/633439015_1218377887101781_8862952429530746866_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/633678279_1218712280401675_6963231146871438469_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/633686511_1218712530401650_4117954619450168075_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/633770859_1220003660272537_3375897946706618797_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/633804897_1218712587068311_1826788322184036476_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/633888696_1218712430401660_6766004310957294035_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/633910819_1220003760272527_3263494732732721538_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/633931112_1218712627068307_3768784843131173239_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/634044673_1220003276939242_4610224751307100023_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/634310880_1218712327068337_3798631274082791119_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/634352535_1218712237068346_4643518383378343220_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/634719380_1218712387068331_2458189272045771046_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/636757512_1222667096672860_5950975237629728125_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/639195292_1222667153339521_7237679307660550554_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/639562518_1222667040006199_7311778934116998455_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/639675168_1225641683042068_6918614249891420433_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/639729463_1223486283257608_7017737041051597522_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/639763368_1224172756522294_4532611522602943279_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/639769194_1225641379708765_6234366732407123438_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/639825783_1225641446375425_4517796528549818511_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/640075777_1226533312952905_8834957393935088749_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/640123410_1223486333257603_5488753227100185111_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/640134571_1225641579708745_1365121173072711855_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/640262337_1223486399924263_8887507538752386006_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/640282140_1225641263042110_7950049617776876832_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/640848007_1227249832881253_3019213349482767708_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/641281941_1224172639855639_1445954191826633638_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/641394678_1223486453257591_342718375207324370_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/641450018_1227249922881244_4733057709208711034_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/641459730_1227250006214569_5028411347177591305_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/641532741_1227249876214582_5467456769163189404_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/641622529_1225641529708750_3816280575418070592_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/643404243_1227249966214573_2555283929736291768_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/644770750_1230633009209602_5070502166365211999_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/645011094_1232075682398668_350994580587882308_n.webp",
  "https://raw.githubusercontent.com/kidiee558/sunrise-naturalne--wiece-zdj-cia/main/646563574_1233464952259741_6493237992503577671_n.webp"
];

export const availableProjects: Project[] = [
  {
    id: "1",
    title: "Bukiet 'Pudrowy Poranek'",
    price: "159 zł",
    description: "Delikatna kompozycja w odcieniach pudrowego różu i bieli. Zapach: piwonia i zamsz.",
    imageUrl: githubImages[0]
  },
  {
    id: "2",
    title: "Koszyczek 'Leśne Ukojenie'",
    price: "199 zł",
    description: "Zestaw relaksacyjny z woskami w kształcie liści. Zapach: drzewo sandałowe i mech.",
    imageUrl: githubImages[1]
  },
  {
    id: "3",
    title: "Cyfra '18' z kwiatami",
    price: "89 zł",
    description: "Ręcznie zalewana cyfra 18 z zatopionymi suszonymi płatkami róż. Idealna na prezent.",
    imageUrl: githubImages[2]
  },
  {
    id: "4",
    title: "Zestaw Podziękowań",
    price: "120 zł",
    description: "Małe świeczuszki w słoiczkach z personalizowaną etykietą dla gości weselnych.",
    imageUrl: githubImages[3]
  },
  {
    id: "5",
    title: "Świeca 'Złota Jesień'",
    price: "69 zł",
    description: "Świeca w szkle z nutami dyni, cynamonu i goździków. Rozgrzewający zapach.",
    imageUrl: githubImages[4]
  },
  {
    id: "6",
    title: "Bukiet 'Letnia Bryza'",
    price: "149 zł",
    description: "Kompozycja z woskowymi słonecznikami i chabrami. Zapach: morska sól i szałwia.",
    imageUrl: githubImages[5]
  },
  {
    id: "7",
    title: "Świeca Rzeźbiona 'Wenus'",
    price: "79 zł",
    description: "Klasyczna rzeźba z naturalnego wosku sojowego. Piękna dekoracja wnętrza.",
    imageUrl: githubImages[6]
  },
  {
    id: "8",
    title: "Zestaw 'Domowe SPA'",
    price: "249 zł",
    description: "Duży zestaw prezentowy z 3 świecami, solą do kąpieli i woskami zapachowymi.",
    imageUrl: githubImages[7]
  }
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    clientName: "Ania K.",
    projectDescription: "Personalizowany bukiet na 50. rocznicę ślubu",
    opinion: "Wykonanie przerosło moje oczekiwania! Przepiękny zapach i dbałość o każdy detal. Rodzice byli zachwyceni, a bukiet pachnie na cały dom nawet bez odpalania.",
    imageUrl: githubImages[8]
  },
  {
    id: "t2",
    clientName: "Karolina M.",
    projectDescription: "Zestaw 50 podziękowań dla gości",
    opinion: "Świece od Sunrise to małe dzieła sztuki. Goście weselni byli zachwyceni takim upominkiem. Świetny kontakt z panią tworzącą i realizacja na czas!",
    imageUrl: githubImages[9]
  },
  {
    id: "t3",
    clientName: "Marta W.",
    projectDescription: "Koszyczek prezentowy na wieczór panieński",
    opinion: "Koszyczek zrobił furorę! Przepięknie zapakowany, a zapach po otwarciu był po prostu obłędny. Na pewno wrócę po kolejne zamówienia.",
    imageUrl: githubImages[10]
  },
  {
    id: "t4",
    clientName: "Julia S.",
    projectDescription: "Cyfra '30' z naturalnego wosku",
    opinion: "Bardzo oryginalny pomysł na prezent. Cyfra wyglądała przepięknie, bardzo estetycznie wykonana. Przyjaciółka była wzruszona.",
    imageUrl: githubImages[11]
  },
  {
    id: "t5",
    clientName: "Kasia L.",
    projectDescription: "Zestaw świec do salonu",
    opinion: "Najpiękniejsze świece jakie miałam. Palą się równo, nie kopcą, a zapach unosi się w całym domu. Polecam każdemu miłośnikowi pięknych wnętrz.",
    imageUrl: githubImages[12]
  },
  {
    id: "t6",
    clientName: "Piotr D.",
    projectDescription: "Prezent na Dzień Matki",
    opinion: "Mama była zachwycona bukietem z wosku. Wygląda jak żywy, a pachnie jeszcze lepiej. Super alternatywa dla tradycyjnych kwiatów.",
    imageUrl: githubImages[13]
  }
];

export const portfolioImages = githubImages.slice(14);
