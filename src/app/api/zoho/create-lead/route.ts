import { NextRequest, NextResponse } from 'next/server';

async function getZohoAccessToken(): Promise<string> {
  const params = new URLSearchParams({
    refresh_token: process.env.ZOHO_REFRESH_TOKEN!,
    client_id:     process.env.ZOHO_CLIENT_ID!,
    client_secret: process.env.ZOHO_CLIENT_SECRET!,
    grant_type:    'refresh_token',
  });

  const res = await fetch(
    `https://accounts.zoho.com/oauth/v2/token?${params.toString()}`,
    { method: 'POST' }
  );

  if (!res.ok) {
    throw new Error(`Zoho token request failed: ${res.status}`);
  }

  const data = await res.json();
  if (!data.access_token) {
    throw new Error(`No access_token in Zoho response: ${JSON.stringify(data)}`);
  }

  return data.access_token as string;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const {
      fullName,
      mobile,
      email,
      dob,
      pan,
      aadhaar,
      employmentType,
      monthlyIncome,
      loanType,
      loanAmount,
      city,
    } = body;

    if (!fullName || !mobile) {
      return NextResponse.json(
        { error: 'fullName and mobile are required' },
        { status: 400 }
      );
    }

    // Split fullName into first + last for Zoho
    const nameParts  = String(fullName).trim().split(' ');
    const lastName   = nameParts.length > 1 ? nameParts.slice(1).join(' ') : nameParts[0];
    const firstName  = nameParts.length > 1 ? nameParts[0] : '';

    const description = [
      dob            && `DOB: ${dob}`,
      pan            && `PAN: ${pan}`,
      aadhaar        && `Aadhaar: ${aadhaar}`,
      employmentType && `Employment: ${employmentType}`,
      monthlyIncome  && `Monthly Income: ₹${monthlyIncome}`,
      loanType       && `Loan Type: ${loanType}`,
      loanAmount     && `Loan Amount: ₹${loanAmount}`,
      city           && `City: ${city}`,
    ]
      .filter(Boolean)
      .join('\n');

    const accessToken = await getZohoAccessToken();

    const leadPayload = {
      data: [
        {
          Last_Name:    lastName,
          First_Name:   firstName,
          Phone:        mobile,
          Mobile:       mobile,
          Email:        email || undefined,
          City:         city  || undefined,
          Lead_Source:  'Website Form',
          Description:  description || undefined,
          Annual_Revenue: monthlyIncome ? Number(monthlyIncome) * 12 : undefined,
        },
      ],
    };

    const zohoRes = await fetch('https://www.zohoapis.com/crm/v2/Leads', {
      method:  'POST',
      headers: {
        Authorization:  `Zoho-oauthtoken ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(leadPayload),
    });

    const zohoData = await zohoRes.json();

    if (!zohoRes.ok) {
      console.error('Zoho CRM error:', zohoData);
      return NextResponse.json(
        { error: 'Failed to create lead in Zoho CRM', details: zohoData },
        { status: 502 }
      );
    }

    const record = zohoData?.data?.[0];
    if (record?.code !== 'SUCCESS') {
      console.error('Zoho lead creation failed:', record);
      return NextResponse.json(
        { error: 'Zoho CRM rejected the lead', details: record },
        { status: 422 }
      );
    }

    return NextResponse.json({ success: true, id: record.details?.id });
  } catch (err) {
    console.error('create-lead error:', err);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
