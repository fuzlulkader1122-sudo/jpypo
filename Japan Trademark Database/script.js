// বিস্তারিত ট্রেডমার্ক ডাটাবেজ (কোম্পানির লোগো, ওয়ার্ডমার্ক, ক্লাসসহ অন্যান্য তথ্য)
const trademarkDatabase = [
    {
        logo: "doinikfeni.jpg", // চাইলে আলাদা কোম্পানির আলাদা লোগো দিতে পারেন, না থাকলে মেইন লোগো দেখাবে
        wordMark: "Doinik Feni (দৈনিক ফেনী)",
        applNo: "TM-2023-29859",
        classNo: "Class 16, 35, 41",
        applDate: "2023-05-12",
        proprietor: "Doinik Feni",
        status: "Registered",
        goodsDesc: "Newspapers, news publications, digital news services, media content, and online publishing services."
    },
    {
        logo: "moonit.jpg",
        wordMark: "Moon IT Training Institute, Feni",
        applNo: "TM-2022-987654",
        classNo: "Class 16, 41",
        applDate: "2022-11-20",
        proprietor: "Moon IT Training Institute",
        status: "Registered",
        goodsDesc: "Educational services, computer training, language training, vocational training, training institute services, and printed educational materials."
    },
    {
        logo: "fenimedia.jpg",
        wordMark: "Feni Media (ফেনী মিডিয়া)",
        applNo: "TM-2022-987654",
        classNo: "Class 16, 35, 41",
        applDate: "2020-03-15",
        proprietor: "Feni Media",
        status: "Registered",
        goodsDesc: "Media and news services, digital news publishing, online content creation, advertising, and broadcast media services."
        
    },
    {
        logo: "probashitv.jpg",
        wordMark: "Probashi TV",
        applNo: "TM-2019-382914",
        classNo: "Class 16, 35, 41",
        applDate: "2019-07-22",
        proprietor: "Probashi TV",
        status: "Registered",
        goodsDesc: "Media and news services, worldwide news broadcasting, digital news publishing, online content creation, and advertising services."
        
    },
    {
        logo: "news928.jpg",
        wordMark: "News 928",
        applNo: "TM-2021-692415",
        classNo: "Class 16, 35, 41",
        applDate: "Class 16, 35, 41",
        proprietor: "News 928",
        status: "Registered",
        goodsDesc: "Media and news services, digital news publishing, online content creation, local news broadcasting, and advertising services.."
        
    },
    {
        logo: "nasiruddinkhondokar.jpg",
        wordMark: "Nasir Uddin Khondaker",
        applNo: "TM-2022-741852",
        classNo: "Class 35, 41",
        applDate: "2022-04-19",
        proprietor: "Nasir Uddin Khondaker",
        status: "Registered",
        goodsDesc: "Political organization services, public relations, social awareness campaigns, media content services, and public speaking services."
        
    },
    {
        logo: "evarcare.jpg",
        wordMark: "FENI EVERCARE DIAGNOSTIC CENTER",
        applNo: "TM-2018-492103",
        classNo: "Class 5, 10, 44",
        applDate: "2018-09-14",
        proprietor: "FENI EVERCARE DIAGNOSTIC CENTER",
        status: "Registered",
        goodsDesc: "Medical services, diagnostic center services, healthcare, medical consultations, X-ray, ultrasonography, ECG, and medical check-up services."
        
    },
    {
        logo: "saika.jpg",
        wordMark: "সাইকা হেলথ কেয়ার সেন্টার",
        applNo: "TM-2017-918234",
        classNo: "Class 5, 10, 44",
        applDate: "Class 5, 10, 44",
        proprietor: "Class 5, 10, 44",
        status: "Class 5, 10, 44",
        goodsDesc: "Medical services, computerized diagnostic and consultation center services, healthcare, and medical check-up services."
        
    },
    {
        logo: "rsm.jpg",
        wordMark: "নিরাপদ সড়ক আন্দোলন-নিসআ",
        applNo: "TM-2020-619284",
        classNo: "Class 35, 45",
        applDate: "2020-08-18",
        proprietor: "Nirapod Sarak Andolan - Nisa",
        status: "Registered",
        goodsDesc: "Community organization services, social welfare services, public awareness campaigns, road safety advocacy, and civic promotion services."
        
    },
    {
        logo: "ddlab.jpg",
        wordMark: "DD Lab Specialised Diagnostic & Consultation Centre",
        applNo: "TM-2019-847291",
        classNo: "Class 5, 10, 44",
        applDate: "2019-10-25",
        proprietor: "DD Lab Specialised Diagnostic & Consultation Centre",
        status: "Registered",
        goodsDesc: "Medical services, specialized diagnostic services, medical consultation services, healthcare, and clinical laboratory services."
        
    },
    {
        logo: "badhon.jpg",
        wordMark: "Badhon's World",
        applNo: "TM-2021-314892",
        classNo: "Class 9, 35",
        applDate: "2021-02-14",
        proprietor: "Badhon's World",
        status: "Registered",
        goodsDesc: "Unique gadgets, electronic accessories, retail store services, e-commerce, reselling platform services, and consumer electronics."
        
    },
    {
        logo: "sotteronusondhan.jpg",
        wordMark: "সত্যের অনুসন্ধান ২৪",
        applNo: "TM-2020-418923",
        classNo: "Class 16, 35, 41",
        applDate: "2020-05-10",
        proprietor: "Sotter Onusandhan 24",
        status: "Registered",
        goodsDesc: "News and media services, digital news publishing, online content creation, breaking news broadcasting, and advertising services."
        
    },
    {
        logo: "n11.jpg",
        wordMark: "N11 Business Line",
        applNo: "TM-2020-538194",
        classNo: "Class 35, 36",
        applDate: "2020-09-12",
        proprietor: "N11 Business Line",
        status: "Registered",
        goodsDesc: "Business services, business consultancy, financial services, enterprise solutions, and commercial advertising."
        
    },
    {
        logo: "fenirtalash.png",
        wordMark: "ফেনীর তালাশ fenir talash",
        applNo: "TM-2019-582104",
        classNo: "Class 16, 35, 41",
        applDate: "2019-12-05",
        proprietor: "ফেনীর তালাশ (Fenir Talash)",
        status: "Registered",
        goodsDesc: "News and media services, digital news publishing, online journalism, news broadcasting, and advertising services."
        
    },
    {
        logo: "fenitalks.jpg",
        wordMark: "Feni Talks",
        applNo: "TM-2021-984321",
        classNo: "Class 16, 35, 41",
        applDate: "2021-08-14",
        proprietor: "Feni Talks",
        status: "Registered",
        goodsDesc: "Media and news services, digital news publishing, online content creation, local reporting, and advertising services."
        
    },
    {
        logo: "hamandista.jpg",
        wordMark: "HamaanDista - হামানদিস্তা",
        applNo: "TM-2018-735192",
        classNo: "Class 3, 35",
        applDate: "2018-05-20",
        proprietor: "HamaanDista - হামানদিস্তা",
        status: "Registered",
        goodsDesc: "Skincare products, cosmetics, retail store services, e-commerce, and commercial sales of beauty and personal care goods."
        
    },
    {
        logo: "8bit.jpg",
        wordMark: "8Bit Cafe",
        applNo: "TM-2021-452190",
        classNo: "Class 35, 41, 43",
        applDate: "2021-05-18",
        proprietor: "8Bit Cafe",
        status: "Registered",
        goodsDesc: "Café and restaurant services, video game lounge services, gaming tournaments, food and beverage services, and entertainment services."
        
    },
    {
        logo: "onusondan.jpg",
        wordMark: "অনুসন্ধান-২৪",
        applNo: "TM-2022-684912",
        classNo: "Class 16, 35, 41",
        applDate: "2022-09-05",
        proprietor: "অনুসন্ধান -24",
        status: "Registered",
        goodsDesc: "Media and news services, digital news publishing, online journalism, news reporting, and advertising services."
        
    },
    {
        logo: "bdrcs.jpg",
        wordMark: "Bangladesh Red Crescent Society (BDRCS)",
        applNo: "TM-2019-204851",
        classNo: "Class 35, 36, 44, 45",
        applDate: "2019-04-12",
        proprietor: "Bangladesh Red Crescent Society (BDRCS)",
        status: "Registered",
        goodsDesc: "Non-profit humanitarian services, charitable services, disaster relief, emergency response, healthcare services, and public welfare campaigns."
        
    },
    {
        logo: "halalshot.jpg",
        wordMark: "Halal Shoot",
        applNo: "TM-2021-719342",
        classNo: "Class 9, 35, 41",
        applDate: "2021-10-12",
        proprietor: "Halal Shoot",
        status: "Registered",
        goodsDesc: "Video production services, creative studio services, media content creation, digital photography, and commercial advertising."
        
    },
    {
        logo: "iab.jpg",
        wordMark: "Islami Andolan Bangladesh",
        applNo: "TM-2018-392184",
        classNo: "Class 35, 41, 45",
        applDate: "2018-11-22",
        proprietor: "Islami Andolan Bangladesh",
        status: "Registered",
        goodsDesc: "Political organization services, public awareness campaigns, social welfare services, publication of political materials, and civic promotion."
        
    },
    {
        logo: "fenirrupantor.jpg",
        wordMark: "ফেনীর রূপান্তর - Fenir Rupantor",
        applNo: "TM-2020-718293",
        classNo: "Class 16, 35, 41",
        applDate: "2020-07-22",
        proprietor: "ফেনীর রূপান্তর - Fenir Rupantor",
        status: "Registered",
        goodsDesc: "News and media services, digital news publishing, online journalism, news reporting, and advertising services."
        
    },
    {
        logo: "fenirprantor.jpg",
        wordMark: "Fenir Prantor",
        applNo: "TM-2021-504918",
        classNo: "Class 16, 35, 41",
        applDate: "2021-06-15",
        proprietor: "Fenir Prantor",
        status: "Registered",
        goodsDesc: "News and media services, digital news publishing, online journalism, news reporting, and advertising services."
        
    },
    {
        logo: "ftg.jpg",
        wordMark: "Fenian Travel Group - FTG",
        applNo: "TM-2022-192847",
        classNo: "Class 35, 39",
        applDate: "2022-04-10",
        proprietor: "Fenian Travel Group - FTG",
        status: "Registered",
        goodsDesc: "Travel agency services, tour management, tour guide services, booking of travel tickets, resort and hotel booking, and transport services."
        
    },
    {
        logo: "bipasha.jpg",
        wordMark: "Bipasha",
        applNo: "TM-2021-619428",
        classNo: "Class 9, 35, 41",
        applDate: "2021-07-15",
        proprietor: "Bipasha",
        status: "Registered",
        goodsDesc: "Musical entertainment services, audio and video recording production, digital content creation, singer services, and promotional media."
        
    },
    {
        logo: "selim.jpg",
        wordMark: "Hossain Mohammad Salim",
        applNo: "TM-2019-84729114",
        classNo: "Class 35, 41, 45",
        applDate: "2019-08-30",
        proprietor: "Hossain Mohammad Salim",
        status: "Registered",
        goodsDesc: "Public figure services, social organization services, public awareness campaigns, educational speeches, and publication services."
        
    },
    {
        logo: "hizbutbangla.jpg",
        wordMark: "আমরা হেযবুত তওহীদ",
        applNo: "TM-2020-318492",
        classNo: "Class 35, 41, 45",
        applDate: "2020-02-18",
        proprietor: "আমরা হেযবুত তওহীদ",
        status: "Registered",
        goodsDesc: "Social organization services, public awareness campaigns, educational publications, and community welfare services."
        
    },
    {
        logo: "hizbuttawheed.jpg",
        wordMark: "Hezbut Tawheed",
        applNo: "TM-2021-3148925",
        classNo: "Class 35, 41, 45",
        applDate: "2021-02-15",
        proprietor: "Hezbut Tawheed",
        status: "Registered",
        goodsDesc: "Non-profit organization services, public awareness campaigns, educational publications, and community welfare services."
        
    },
    {
        logo: "arafatshifat.jpg",
        wordMark: "Arafat Hossain Shifat",
        applNo: "TM-2022-491823",
        classNo: "Class 35, 41, 45",
        applDate: "2022-07-11",
        proprietor: "Arafat Hossain Shifat",
        status: "Registered",
        goodsDesc: "Digital content creation, public figure services, online media representation, social networking services, and promotional branding."
        
    },
    {
        logo: "slsh.jpg",
        wordMark: "Star Line Specialized Hospital",
        applNo: "TM-2020-581920",
        classNo: "Class 5, 10, 44",
        applDate: "2020-10-05",
        proprietor: "Star Line Specialized Hospital",
        status: "Registered",
        goodsDesc: "Hospital services, specialized medical care, diagnostic laboratory services, healthcare, and medical consultation."
        
    },
    {
        logo: "starfood.jpg",
        wordMark: "Star Line Food Products Ltd.",
        applNo: "TM-2017-194820",
        classNo: "Class 29, 30, 35",
        applDate: "2017-08-14",
        proprietor: "Microsoft Corporation",
        status: "Registered",
        goodsDesc: "Food products, biscuits, toast, bakery items, processed foods, snacks, and commercial distribution services."
        
    },
    {
        logo: "starlinebus.jpg",
        wordMark: "Star Line Special Bus Service",
        applNo: "TM-2016-158291",
        classNo: "Class 35, 39",
        applDate: "2016-03-22",
        proprietor: "Star Line Special Bus Service",
        status: "Registered",
        goodsDesc: "Transport services, bus passenger transportation, chair coach services, AC and non-AC bus transport, and travel management."
        
    },
    {
        logo: "ssis.png",
        wordMark: "Starline Sprout International School",
        applNo: "TM-2020-418293",
        classNo: "Class 16, 35, 41",
        applDate: "2020-05-12",
        proprietor: "Starline Sprout International School",
        status: "Registered",
        goodsDesc: "Educational services, school and academic instruction, English version curriculum, publishing of educational materials, and school management."
        
    },
    {
        logo: "onlinefenisomachar.jpg",
        wordMark: "অনলাইন ফেনী সমাচার",
        applNo: "TM-2020-519283",
        classNo: "Class 16, 35, 41",
        applDate: "2020-08-11",
        proprietor: "Online Feni Samachar",
        status: "Registered",
        goodsDesc: "News and media services, digital news publishing, online journalism, news reporting, and advertising services."
        
    },
    {
        logo: "studiowadha.jpg",
        wordMark: "Studio Wahdah",
        applNo: "TM-2021-829104",
        classNo: "Class 9, 42",
        applDate: "2024-01-15",
        proprietor: "Studio Wahdah",
        status: "Under Examination",
        goodsDesc: "Computer operating systems, cloud computing software, and hardware peripherals."
        
    },
      
    
];

// সার্চ বাটনে ক্লিক করলে বা এন্টার প্রেস করলে কাজ করবে
document.getElementById('searchBtn').addEventListener('click', performSearch);
document.getElementById('searchInput').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        performSearch();
    }
});

function performSearch() {
    const query = document.getElementById('searchInput').value.trim().toLowerCase();
    const resultsContainer = document.getElementById('resultsContainer');
    const resultContent = document.getElementById('resultContent');

    if (query === "") {
        alert("অনুগ্রহ করে কোনো ট্রেডমার্কের নাম বা নম্বর লিখুন।");
        return;
    }

    // ডাটাবেজ থেকে ম্যাচিং ট্রেডমার্ক খোঁজা
    const matchedResults = trademarkDatabase.filter(item => 
        item.wordMark.toLowerCase().includes(query) || 
        item.applNo.toLowerCase().includes(query) || 
        item.proprietor.toLowerCase().includes(query)
    );

    resultsContainer.style.display = "block";
    resultContent.innerHTML = "";

    if (matchedResults.length > 0) {
        matchedResults.forEach(item => {
            resultContent.innerHTML += `
                <div class="result-item" style="border: 1px solid #ddd; padding: 15px; margin-bottom: 15px; border-radius: 6px; background: #fff;">
                    <table style="width: 100%; border-collapse: collapse;">
                        <tr>
                            <td style="width: 150px; vertical-align: top; padding-right: 15px;">
                                <img src="${item.logo}" alt="Logo" style="width: 120px; height: auto; border: 1px solid #eee; padding: 5px; background: #fafafa;" onerror="this.src='images/logo.png'">
                            </td>
                            <td style="vertical-align: top;">
                                <table style="width: 100%; font-size: 14px; border-collapse: collapse;">
                                    <tr>
                                        <td style="padding: 4px 0; width: 30%;<strong>Word Mark:</strong></td>
                                        <td style="padding: 4px 0; color: #004080; font-weight: bold;">${item.wordMark}</td>
                                    </tr>
                                    <tr>
                                        <td style="padding: 4px 0;"><strong>Appl. No.:</strong></td>
                                        <td style="padding: 4px 0;">${item.applNo}</td>
                                    </tr>
                                    <tr>
                                        <td style="padding: 4px 0;"><strong>Class:</strong></td>
                                        <td style="padding: 4px 0;">${item.classNo}</td>
                                    </tr>
                                    <tr>
                                        <td style="padding: 4px 0;"><strong>Appl. Date:</strong></td>
                                        <td style="padding: 4px 0;">${item.applDate}</td>
                                    </tr>
                                    <tr>
                                        <td style="padding: 4px 0;"><strong>Proprietor:</strong></td>
                                        <td style="padding: 4px 0;">${item.proprietor}</td>
                                    </tr>
                                    <tr>
                                        <td style="padding: 4px 0;"><strong>Status:</strong></td>
                                        <td style="padding: 4px 0; color: #2e7d32; font-weight: bold;">${item.status}</td>
                                    </tr>
                                    <tr>
                                        <td style="padding: 4px 0; vertical-align: top;"><strong>Goods & Services:</strong></td>
                                        <td style="padding: 4px 0; color: #555;">${item.goodsDesc}</td>
                                    </tr>
                                </table>
                            </td>
                        </tr>
                    </table>
                </div>
            `;
        });
    } else {
        resultContent.innerHTML = `<p style="color: red; text-align: center; padding: 15px;">商標に関する情報は確認されませんでした。</p>`;
    }
}