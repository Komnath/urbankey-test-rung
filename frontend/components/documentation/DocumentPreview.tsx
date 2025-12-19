import React, { forwardRef } from 'react';
import { DocumentData, DOCUMENT_DICTIONARY } from '@/lib/document-templates';

interface DocumentPreviewProps {
    data: DocumentData;
    templateType: string;
    template?: any; // Full template object to access custom fields/background
    language?: 'EN' | 'TH';
}

const DocumentPreview = forwardRef<HTMLDivElement, DocumentPreviewProps>(({ data, templateType, template, language = 'EN' }, ref) => {
    const t = DOCUMENT_DICTIONARY[language];

    // Custom Template Layout (Image Background + Overlays)
    if (template?.isCustom) {
        return (
            <div ref={ref} className="bg-white text-black shadow-lg w-[794px] h-[1123px] relative overflow-hidden print:shadow-none mb-8">
                {/* Background Image */}
                {template.backgroundImage && (
                    <img
                        src={template.backgroundImage}
                        alt="Background"
                        className="absolute inset-0 w-full h-full object-contain object-top pointer-events-none"
                    />
                )}

                {/* Overlaid Fields */}
                {template.fields.map((field: any) => {
                    let value = (data as any)[field.key];

                    // Helper for signatures in custom fields - display image instead of text
                    if (field.key.includes('Signature') && value) {
                        return (
                            <div
                                key={field.id}
                                style={{
                                    position: 'absolute',
                                    left: field.x,
                                    top: field.y,
                                    width: field.width,
                                    height: field.height,
                                }}
                                className="flex items-center justify-center p-1"
                            >
                                <img src={value} alt="Signature" className="h-full max-w-full object-contain" />
                            </div>
                        );
                    }

                    return (
                        <div
                            key={field.id}
                            style={{
                                position: 'absolute',
                                left: field.x,
                                top: field.y,
                                width: field.width,
                                height: field.height,
                                fontSize: '12px',
                                lineHeight: '1.2',
                                fontFamily: 'sans-serif',
                                display: 'flex',
                                alignItems: 'center',
                                overflow: 'hidden',
                                whiteSpace: 'nowrap'
                            }}
                            className="text-blue-900 font-medium px-1"
                        >
                            {value || ''}
                        </div>
                    );
                })}
            </div>
        );
    }

    // Receipt Layout
    if (templateType === 'receipt') {
        return (
            <div ref={ref} className="bg-white text-black p-[50px] shadow-lg w-[794px] min-h-[1123px] text-sm relative">
                <div className="border-2 border-primary/20 p-8 h-full">
                    <div className="flex justify-between items-start mb-12">
                        <div>
                            <h1 className="text-4xl font-bold text-primary mb-2">{t.receipt}</h1>
                            <p className="text-gray-500">UrbanKey Real Estate Co., Ltd.</p>
                            <p className="text-gray-500">123 Sathorn Road, Bangkok</p>
                        </div>
                        <div className="text-right">
                            <p className="font-bold text-lg">NO: {`RCT-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000)}`}</p>
                            <p>{t.date}: {new Date().toLocaleDateString()}</p>
                        </div>
                    </div>

                    <div className="bg-gray-50 p-6 rounded-lg mb-8">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <p className="text-xs text-gray-500 uppercase">Received From</p>
                                <p className="font-semibold text-lg">{data.tenantName || "[Payer Name]"}</p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-500 uppercase">Amount</p>
                                <p className="font-semibold text-lg text-primary">THB {data.price || "0.00"}</p>
                            </div>
                        </div>
                    </div>

                    <div className="mb-8">
                        <p className="mb-2">For Payment of:</p>
                        <div className="border-b border-dashed border-gray-300 pb-2 mb-2">
                            <span className="font-medium">Deposit / Booking Fee</span> for Property: <span className="font-bold">{data.projectName || "[Property Name]"}</span>
                        </div>
                        <div className="border-b border-dashed border-gray-300 pb-2">
                            Unit: {data.unitNumber || "-"}, Address: {data.address || "-"}
                        </div>
                    </div>

                    <div className="mt-20 grid grid-cols-2 gap-20">
                        <div className="text-center">
                            <div className="border-b border-black mb-2 h-10"></div>
                            <p>Authorized Signature</p>
                        </div>
                        <div className="text-center">
                            <div className="border-b border-black mb-2 h-10"></div>
                            <p>Payer Signature</p>
                        </div>
                    </div>

                    <div className="absolute bottom-10 left-0 right-0 text-center text-xs text-gray-400">
                        Generated by UrbanKey Platform
                    </div>
                </div>
            </div>
        );
    }

    // Booking/Provisional Offer Layout
    if (templateType === 'booking') {
        return (
            <div ref={ref} className="bg-white text-black p-[50px] shadow-lg w-[794px] min-h-[1123px] text-sm relative">
                <div className="text-center mb-10">
                    <h1 className="text-2xl font-bold uppercase tracking-widest text-primary">{t.booking}</h1>
                    <div className="w-24 h-1 bg-[#FFA800] mx-auto mt-2"></div>
                </div>

                <div className="space-y-8 font-serif">
                    <section>
                        <h3 className="font-bold border-b border-gray-300 mb-2 text-lg">1. {t.property_details}</h3>
                        <div className="grid grid-cols-2 gap-4">
                            <p><span className="font-semibold">{t.project}:</span> {data.projectName}</p>
                            <p><span className="font-semibold">{t.unit}:</span> {data.unitNumber}</p>
                            <p className="col-span-2"><span className="font-semibold">{t.address}:</span> {data.address}</p>
                        </div>
                    </section>

                    <section>
                        <h3 className="font-bold border-b border-gray-300 mb-2 text-lg">2. The Buyer / Offeror</h3>
                        <p><span className="font-semibold">Name:</span> {data.tenantName || "[Buyer Name]"}</p>
                        <p><span className="font-semibold">ID/Passport:</span> {data.tenantID || "-"}</p>
                    </section>

                    <section>
                        <h3 className="font-bold border-b border-gray-300 mb-2 text-lg">3. {t.the_offer}</h3>
                        <p>The Buyer hereby offers to purchase/rent the property at the price of:</p>
                        <p className="text-2xl font-bold text-center my-6 text-primary">THB {data.price || "__________"}</p>
                        <p className="mb-2">Subject to the following conditions:</p>
                        <ul className="list-disc pl-5 space-y-2 mt-2 bg-gray-50 p-4 rounded">
                            <li>Contract to be signed by: <span className="font-semibold">{data.startDate || "__________"}</span></li>
                            <li>Deposit Required: <span className="font-semibold">THB {data.deposit || "__________"}</span></li>
                            {data.specialConditions && (
                                <li className="text-red-700 italic">Note: {data.specialConditions}</li>
                            )}
                        </ul>
                    </section>

                    <div className="mt-20">
                        <p className="mb-12">Agreed and Signed by:</p>
                        <div className="grid grid-cols-2 gap-20">
                            <div className="text-center">
                                <div className="border-b border-black mb-2 h-10"></div>
                                <p>{t.buyer}</p>
                            </div>
                            <div className="text-center">
                                <div className="border-b border-black mb-2 h-10"></div>
                                <p>{t.agent}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // Default (Contract) Layout for Rent, Buy, Commission
    const title = templateType === 'buy' ? t.agreement_buy : (templateType === 'commission' ? t.agreement_commission : t.agreement_rent);

    return (
        <div ref={ref} className="bg-white text-black p-[50px] shadow-lg w-[794px] min-h-[1123px] text-sm font-serif">
            <div className="text-center mb-8">
                <h1 className="text-2xl font-bold uppercase tracking-widest mb-2 text-[#120084]">
                    {title}
                </h1>
                <div className="w-24 h-1 bg-[#FFA800] mx-auto mb-2"></div>
                <p className="text-gray-500">{t.made_on} {data.signDate ? new Date(data.signDate).toLocaleDateString() : '________________'}</p>
            </div>

            <div className="space-y-6 text-justify leading-relaxed">
                <p>
                    {t.made_on} <span className="font-bold bg-yellow-100 px-1">{data.signDate ? new Date(data.signDate).toLocaleDateString() : '________________'}</span> {t.at} UrbanKey HQ.
                </p>

                <p>
                    <strong>{t.between}:</strong> <br />
                    <span className="font-bold bg-yellow-100 px-1">{data.landlordName || "[Landlord/Seller Name]"}</span>
                    {data.landlordID && <span className="text-gray-600 text-xs ml-2">(ID: {data.landlordID})</span>} <br />
                    (hereinafter referred to as the "{templateType === 'buy' ? t.seller : t.landlord}")
                </p>

                <p>
                    <strong>{t.and}:</strong> <br />
                    <span className="font-bold bg-yellow-100 px-1">{data.tenantName || "[Tenant/Buyer Name]"}</span>
                    {data.tenantID && <span className="text-gray-600 text-xs ml-2">(ID: {data.tenantID})</span>} <br />
                    (hereinafter referred to as the "{templateType === 'buy' ? t.buyer : t.tenant}")
                </p>

                <hr className="my-4 border-gray-200" />

                <h3 className="font-bold text-lg border-b pb-1">1. {t.property_details}</h3>
                <p>
                    {templateType === 'buy' ? t.agrees_to_sell : t.agrees_to_rent}:
                    <br />
                    <strong>{t.project}:</strong> {data.projectName || "________________"} <br />
                    <strong>{t.unit}:</strong> {data.unitNumber || "____"} <br />
                    <strong>{t.size}:</strong> {data.sizeSqM || "__"} sq.m <br />
                    <strong>{t.address}:</strong> {data.address || "________________________________________________"}
                </p>

                <h3 className="font-bold text-lg border-b pb-1">2. {templateType === 'buy' ? t.price_sell : t.price_rent}</h3>
                <p>
                    The agreed {templateType === 'buy' ? 'Purchase Price' : 'Monthly Rent'} is <span className="font-bold text-primary">THB {data.price || "__________"}</span>.
                </p>
                {data.deposit && (
                    <p>
                        {t.deposit}: <span className="font-bold">THB {data.deposit}</span>
                    </p>
                )}

                {templateType === 'commission' && (
                    <div className="bg-blue-50 p-6 border border-blue-100 rounded-lg my-4">
                        <h3 className="font-bold text-lg mb-2 text-primary">3. Commission Terms</h3>
                        <p>{t.commission_clause}
                            <span className="font-bold text-lg"> {data.commissionRate || "3"}% </span>
                            of the selling/rental price.</p>
                        <div className="mt-4 pt-4 border-t border-blue-200 flex justify-between items-center">
                            <span>Total Commission Payable:</span>
                            <span className="font-bold text-xl text-primary">THB {data.commissionAmount || "0"}</span>
                        </div>
                        <div className="text-xs text-gray-500 mt-2">
                            Payable to: <strong>{data.agentName}</strong> ({data.agencyName})
                        </div>
                    </div>
                )}

                {data.landlordBankDetails && (
                    <div className="mt-4 p-4 bg-gray-50 rounded border text-sm">
                        <strong>Payment Account:</strong> {data.landlordBankDetails}
                    </div>
                )}

                {data.specialConditions && (
                    <div className="mt-4">
                        <h3 className="font-bold text-lg border-b pb-1">Special Conditions</h3>
                        <p className="italic text-gray-700 mt-2">{data.specialConditions}</p>
                    </div>
                )}

                <h3 className="font-bold text-lg border-b pb-1">{templateType === 'commission' ? '4. Payment Terms' : '3. Term'}</h3>
                <p>
                    {(templateType === 'commission')
                        ? "The commission shall be paid in full upon the successful transfer of ownership at the Department of Lands, or upon signing of the lease agreement/receipt of initial payments as applicable."
                        : (templateType === 'buy'
                            ? `Ownership transfer shall take place at the Land Department on ${data.startDate || "__________"}`
                            : `The lease term shall be for a period of 1 year starting from ${(data.startDate || "__________")} to ${(data.endDate || "__________")}.`
                        )
                    }
                </p>

                <div className="mt-20 grid grid-cols-2 gap-12">
                    <div className="text-center">
                        {data.landlordSignature ? (
                            <img src={data.landlordSignature} alt="Landlord Sign" className="h-16 mx-auto mb-2" />
                        ) : (
                            <div className="border-b border-black mb-2 h-16"></div>
                        )}
                        <p className="font-bold">{templateType === 'buy' ? t.seller : t.landlord}</p>
                    </div>
                    <div className="text-center">
                        {data.tenantSignature ? (
                            <img src={data.tenantSignature} alt="Tenant Sign" className="h-16 mx-auto mb-2" />
                        ) : (
                            <div className="border-b border-black mb-2 h-16"></div>
                        )}
                        <p className="font-bold">{templateType === 'buy' ? t.buyer : t.tenant}</p>
                    </div>
                </div>

                <div className="mt-12 grid grid-cols-2 gap-12">
                    {templateType === 'commission' ? (
                        <div className="text-center">
                            {data.agentSignature ? (
                                <img src={data.agentSignature} alt="Agent Sign" className="h-16 mx-auto mb-2" />
                            ) : (
                                <div className="border-b border-black mb-2 h-16"></div>
                            )}
                            <p className="font-bold">{t.agent}</p>
                        </div>
                    ) : (
                        <div className="text-center">
                            <div className="border-b border-black mb-2 h-16"></div>
                            <p className="font-bold">{t.witness}</p>
                        </div>
                    )}

                    <div className="text-center">
                        <div className="border-b border-black mb-2 h-16"></div>
                        <p className="font-bold">{t.witness}</p>
                    </div>
                </div>
            </div>

            <div className="mt-16 text-xs text-gray-400 text-center border-t pt-4">
                Generated by UrbanKey Platform
            </div>
        </div>
    );
});

DocumentPreview.displayName = 'DocumentPreview';

export default DocumentPreview;
