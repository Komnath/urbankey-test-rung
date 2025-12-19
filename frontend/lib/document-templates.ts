
export type DocumentType = 'rent' | 'buy' | 'commission';

export interface DocumentData {
    // Property Details
    projectName: string;
    unitNumber: string;
    address: string;
    sizeSqM: string;
    bedrooms: string;
    bathrooms: string;

    // Financials
    price: string;
    deposit?: string; // For rent
    advancePayment?: string; // For rent
    contractPeriod?: string; // For rent

    // Commission
    commissionAmount?: string;
    commissionRate?: string;

    // Parties
    landlordName?: string;
    tenantName?: string;
    sellerName?: string;
    buyerName?: string;

    // Extended Document Data for Editable Forms
    // Tenant / Buyer Details
    tenantNationality?: string;
    tenantID?: string; // or Passport No.
    tenantPhone?: string;
    tenantEmail?: string;

    // Landlord / Seller Details
    landlordNationality?: string; // Optional
    landlordID?: string;
    landlordPhone?: string;
    landlordEmail?: string;
    landlordBankDetails?: string; // Bank Name, Account No.

    // Agent / Commission Details
    agentName?: string;
    agencyName?: string;

    // Dates & Terms
    startDate: string;
    endDate?: string;
    signDate: string;
    specialConditions?: string;
    // Signatures (Base64 Data URLs)
    tenantSignature?: string;
    landlordSignature?: string;
    agentSignature?: string;
}

export const initialDocumentData: DocumentData = {
    projectName: "",
    unitNumber: "",
    address: "",
    sizeSqM: "",
    bedrooms: "",
    bathrooms: "",
    price: "",
    startDate: new Date().toISOString().split('T')[0],
    signDate: new Date().toISOString().split('T')[0],
    // Defaults for agent
    agentName: "UrbanKey Agent",
    agencyName: "UrbanKey Real Estate",
};

// ... mockProperties and mockClients remain ...

// Mock Data for Auto-fill - Synced with Listing Manager
export const mockProperties = [
    {
        id: "p1",
        name: "The Monument Thong Lo",
        unit: "45/12",
        address: "998 Sukhumvit 55, Watthana, Bangkok",
        size: "125",
        bed: "3",
        bath: "3",
        price: "85,000",
        type: "Condo"
    },
    {
        id: "p2",
        name: "Park Origin Phrom Phong",
        unit: "22/88",
        address: "70 Sukhumvit 24, Khlong Toei, Bangkok",
        size: "55",
        bed: "2",
        bath: "1",
        price: "42,000",
        type: "Condo"
    },
    {
        id: "p3",
        name: "Tela Thong Lo",
        unit: "18/09",
        address: "229 Thong Lo 13 Alley, Watthana, Bangkok",
        size: "201",
        bed: "3",
        bath: "3",
        price: "200,000",
        type: "Condo"
    }
];

export const mockClients = [
    {
        id: "c1",
        name: "John Smith",
        role: "Tenant",
        nationality: "British",
        idNumber: "P123456789",
        phone: "081-234-5678",
        email: "john.smith@example.com"
    },
    {
        id: "c2",
        name: "Somchai Jai-dee",
        role: "Landlord",
        nationality: "Thai",
        idNumber: "1-1004-98765-43-2",
        bankDetails: "KBank 123-4-56789-0",
        phone: "089-999-8888",
        email: "somchai@example.com"
    },
    {
        id: "c3",
        name: "Alice Wonderland",
        role: "Buyer",
        nationality: "American",
        idNumber: "A987654321",
        phone: "090-111-2222",
        email: "alice@example.com"
    }
];

// Bilingual Dictionary
export const DOCUMENT_DICTIONARY = {
    EN: {
        // Headers
        receipt: "RECEIPT",
        booking: "Provisional Booking & Offer Form",
        agreement_rent: "Residential Rental Agreement",
        agreement_buy: "Sale & Purchase Agreement",
        agreement_commission: "Commission Agreement",

        // Sections
        property_details: "Property Details",
        rental_terms: "Rental Terms",
        payment_terms: "Payment Terms",
        signatures: "Signatures",
        the_offer: "The Offer",

        // Fields / Labels
        date: "Date",
        at: "At",
        between: "Between",
        and: "And",
        project: "Project",
        unit: "Unit",
        size: "Size",
        address: "Address",
        price_rent: "Monthly Rent",
        price_sell: "Purchase Price",
        deposit: "Deposit",
        advance: "Advance Payment",
        term: "Lease Term",
        start: "Start",
        end: "End",

        // Roles
        landlord: "Landlord",
        tenant: "Tenant",
        seller: "Seller",
        buyer: "Buyer",
        witness: "Witness",
        agent: "Agent",

        // Phrases
        made_on: "This Agreement is made on",
        agrees_to_rent: "The Landlord agrees to rent the property located at",
        agrees_to_sell: "The Seller agrees to sell the property located at",
        commission_clause: "The Owner agrees to pay the Agent a commission of:",
    },
    TH: {
        // Headers
        receipt: "ใบเสร็จรับเงิน",
        booking: "ใบจองและข้อเสนอซื้อ",
        agreement_rent: "สัญญาเช่าที่พักอาศัย",
        agreement_buy: "สัญญาจะซื้อจะขาย",
        agreement_commission: "สัญญานายหน้า",

        // Sections
        property_details: "รายละเอียดทรัพย์สิน",
        rental_terms: "ข้อตกลงการเช่า",
        payment_terms: "เงื่อนไขการชำระเงิน",
        signatures: "ลายเซ็น",
        the_offer: "ข้อเสนอ",

        // Fields / Labels
        date: "วันที่",
        at: "ทำที่",
        between: "ระหว่าง",
        and: "และ",
        project: "โครงการ",
        unit: "ห้องเลขที่",
        size: "ขนาด",
        address: "ที่อยู่",
        price_rent: "ค่าเช่าต่อเดือน",
        price_sell: "ราคาซื้อขาย",
        deposit: "เงินประกัน",
        advance: "ค่าเช่าล่วงหน้า",
        term: "ระยะเวลาสัญญา",
        start: "เริ่ม",
        end: "สิ้นสุด",

        // Roles
        landlord: "ผู้ให้เช่า",
        tenant: "ผู้เช่า",
        seller: "ผู้ขาย",
        buyer: "ผู้ซื้อ",
        witness: "พยาน",
        agent: "นายหน้า",

        // Phrases
        made_on: "สัญญานี้ทำขึ้นเมื่อวันที่",
        agrees_to_rent: "ผู้ให้เช่าตกลงให้เช่าทรัพย์สินที่ตั้งอยู่ที่",
        agrees_to_sell: "ผู้ขายตกลงขายทรัพย์สินที่ตั้งอยู่ที่",
        commission_clause: "เจ้าของทรัพย์ตกลงจ่ายค่าบำเหน็จนายหน้าให้แก่นายหน้าเป็นจำนวน:",
    }
};
