export interface LeadPayload {
  loanType: string | null;
  fullName: string | null;
  mobile: string | null;
  email: string | null;
  dob: string | null;
  pan: string | null;
  aadhaar: string | null;
  employmentType: string | null;
  monthlyIncome: number | null;
  loanAmount: number | null;
  city: string | null;
  preferredLender?: string;
  toolSource?: string;
}

export async function pushLead(payload: LeadPayload): Promise<string> {
  await new Promise<void>((resolve) => setTimeout(resolve, 1000));
  const ref = `ZM-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
  console.info('[CRM Mock] Lead pushed:', payload, '| Ref:', ref);
  return ref;
}
