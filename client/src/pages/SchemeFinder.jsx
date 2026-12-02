import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Landmark, RotateCcw, ExternalLink, Play } from 'lucide-react';
import './SchemeFinder.css';

const schemes = [
  {
    name: 'Ayushman Bharat – PM-JAY', benefit: 'Up to ₹5 lakh health cover per eligible family per year',
    statuses: ['BPL', 'Employed', 'Unemployed', 'College student', 'Business owner', 'Farmer'],
    interests: ['Health insurance'], states: ['All'],
    income: 'Usually based on SECC eligibility, not a simple income band',
    documents: ['Aadhaar', 'Ration card / family ID', 'Eligibility verification details', 'Mobile number'],
    official: 'https://beneficiary.nha.gov.in/',
  },
  {
    name: 'Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)', benefit: '₹6,000 per year to eligible landholding farmer families',
    statuses: ['Farmer'], interests: ['Financial assistance', 'Employment'], states: ['All'],
    income: 'Excludes many tax-paying/constitutional postholders',
    documents: ['Aadhaar', 'Land ownership records', 'Bank passbook', 'Mobile number'],
    official: 'https://pmkisan.gov.in/',
  },
  {
    name: 'Kisan Credit Card (KCC)', benefit: 'Short-term credit for crop and farming expenses',
    statuses: ['Farmer'], interests: ['Business / startup loans', 'Financial assistance'], states: ['All'],
    income: 'Check bank and crop-loan norms',
    documents: ['Aadhaar', 'Land documents', 'Bank details', 'Passport-size photo', 'Identity and address proof'],
    official: 'https://www.myscheme.gov.in/schemes/kcc',
  },
  {
    name: 'National Scholarship Portal', benefit: 'Central, state and institute scholarships for eligible students',
    statuses: ['College student'], interests: ['Education scholarships'], ageMax: 35,
    states: ['All'], income: 'Scheme-specific',
    documents: ['Aadhaar', 'Income certificate', 'Caste/category certificate if applicable', 'Marksheets', 'Bank account', 'Domicile certificate'],
    official: 'https://scholars.highereducationinindia.com/',
  },
  {
    name: 'PM Kaushal Vikas Yojana (PMKVY)', benefit: 'Short-term industry-relevant skill training',
    statuses: ['College student', 'Unemployed'], interests: ['Skill development', 'Employment / internships'],
    states: ['All'], income: 'Usually no strict income requirement',
    documents: ['Aadhaar', 'Mobile number', 'Identity proof', 'Qualification details'],
    official: 'https://pmkvyofficial.org/',
  },
  {
    name: 'Pradhan Mantri Mudra Yojana (PMMY)', benefit: 'Collateral-light loans for eligible micro-enterprises',
    statuses: ['Business owner', 'Unemployed', 'Employed'], interests: ['Business / startup loans'],
    states: ['All'], income: 'Bank and business proposal criteria apply',
    documents: ['Aadhaar', 'PAN', 'Address proof', 'Business plan', 'Business proof or quotation', 'Bank statements'],
    official: 'https://www.mudra.org.in/',
  },
  {
    name: 'PM SVANidhi', benefit: 'Collateral-free working-capital loan for street vendors',
    statuses: ['Employed', 'Business owner'], interests: ['Business / startup loans', 'Financial assistance'],
    states: ['All'], income: 'Must be an eligible street vendor',
    documents: ['Aadhaar', 'Vendor certificate or relevant ID', 'Mobile number', 'Bank account'],
    official: 'https://pmsvanidhi.mohua.gov.in/',
  },
  {
    name: 'PM Awas Yojana – Urban', benefit: 'Housing assistance for eligible urban households',
    statuses: ['Employed', 'Unemployed', 'Business owner', 'Farmer'], interests: ['Housing schemes'],
    states: ['All'], income: 'Income-category eligibility depends on the latest PMAY-U rules',
    documents: ['Aadhaar', 'Income proof', 'Bank account', 'Property documents', 'Affidavit / undertaking'],
    official: 'https://pmay-urban.gov.in/',
  },
  {
    name: 'PM Suraksha Bima Yojana (PMSBY)', benefit: 'Accidental death/disability insurance at a low annual premium',
    statuses: ['Employed', 'Unemployed', 'Business owner', 'College student', 'Farmer'],
    interests: ['Pension / insurance'], states: ['All'], ageMax: 70,
    income: 'Savings account holder aged 18–70',
    documents: ['Aadhaar', 'Savings bank account', 'Mobile number', 'Nominee details'],
    official: 'https://www.jansuraksha.gov.in/Files/PMSBY/English/RuleEnglish.pdf',
  },
  {
    name: 'Atal Pension Yojana (APY)', benefit: 'Guaranteed pension options after age 60',
    statuses: ['Employed', 'Unemployed', 'Business owner', 'Farmer'],
    interests: ['Pension / insurance'], states: ['All'], ageMax: 40,
    income: 'Indian citizen/savings account holder meeting APY age rules',
    documents: ['Aadhaar', 'Savings bank account', 'Mobile number', 'Nominee details'],
    official: 'https://www.npscra.nsdl.co.in/scheme-details.php',
  },
  {
    name: 'Sukanya Samriddhi Yojana', benefit: 'Tax-benefit-linked savings for a girl child',
    statuses: ['Employed', 'Unemployed', 'Business owner', 'Farmer'],
    interests: ['Financial assistance'], states: ['All'],
    income: 'Girl child age generally below 10 at account opening',
    documents: ['Birth certificate', 'Guardian identity proof', 'Aadhaar', 'Address proof', 'Passport-size photograph'],
    official: 'https://www.indiapost.gov.in/Financial/pages/content/sukanya-samriddhi-yojna.aspx',
  },
  {
    name: 'Pradhan Mantri Ujjwala Yojana', benefit: 'Support for eligible women to obtain LPG connection',
    statuses: ['Employed', 'Unemployed', 'Housewife', 'Farmer'],
    interests: ['Financial assistance'], states: ['All'],
    income: 'Eligible adult woman from a covered household/category',
    documents: ['Aadhaar', 'Ration card', 'Address proof', 'KYC documents', 'Bank account'],
    official: 'https://www.pmuy.gov.in/',
  },
  {
    name: 'e-Shram Registration', benefit: 'Identity and social-security registration for unorganised workers',
    statuses: ['Employed', 'Unemployed'], interests: ['Pension / insurance', 'Financial assistance'],
    states: ['All'],
    income: 'Unorganised worker meeting e-Shram rules',
    documents: ['Aadhaar', 'Bank account', 'Mobile number linked with Aadhaar'],
    official: 'https://eshram.gov.in/',
  },
];

const steps = [
  { key: 'age', title: 'What is your age group?', options: ['Below 18', '18–21', '22–25', '26–35', '36–60', 'Above 60', 'Not sure'] },
  { key: 'gender', title: 'What is your gender?', options: ['Female', 'Male', 'Other', 'Prefer not to say'] },
  { key: 'state', title: 'Which state or union territory do you live in?', options: ['Maharashtra', 'Delhi', 'Gujarat', 'Karnataka', 'Tamil Nadu', 'Uttar Pradesh', 'Rajasthan', 'Madhya Pradesh', 'West Bengal', 'Other / North-East'] },
  { key: 'category', title: 'What category applies to you?', options: ['General', 'OBC', 'SC', 'ST', 'EWS', 'Minority', 'Not sure'] },
  { key: 'income', title: 'What is your approximate annual family income?', options: ['Below ₹1 lakh', '₹1–2.5 lakh', '₹2.5–5 lakh', '₹5–8 lakh', 'Above ₹8 lakh', 'Not sure'] },
  { key: 'status', title: 'What describes you now?', options: ['College student', 'Unemployed', 'Employed', 'Business owner', 'Farmer', 'Housewife'] },
];

const interests = ['Education scholarships', 'Employment / internships', 'Business / startup loans', 'Financial assistance', 'Housing schemes', 'Health insurance', 'Pension / insurance', 'Skill development'];

export default function SchemeFinder() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({ interests: [] });
  const [showResults, setShowResults] = useState(false);

  const ageNumber = useMemo(() => {
    const age = answers.age;
    if (age === 'Below 18') return 16;
    if (age === '18–21') return 20;
    if (age === '22–25') return 24;
    if (age === '26–35') return 30;
    if (age === '36–60') return 45;
    if (age === 'Above 60') return 65;
    return null;
  }, [answers.age]);

  const matches = useMemo(() => {
    return schemes.map((scheme) => {
      let score = 0;
      if (scheme.statuses.includes(answers.status)) score += 4;
      if (scheme.interests.some((interest) => answers.interests.includes(interest))) score += 5;
      if (scheme.states.includes('All') || scheme.states.includes(answers.state)) score += 1;
      if (scheme.ageMax && ageNumber && ageNumber <= scheme.ageMax) score += 2;
      if (scheme.ageMax && ageNumber && ageNumber > scheme.ageMax) score -= 20;
      return { ...scheme, score };
    }).filter((scheme) => scheme.score > 0).sort((a, b) => b.score - a.score);
  }, [answers, ageNumber]);

  const selectAnswer = (key, value) => setAnswers((current) => ({ ...current, [key]: value }));
  const toggleInterest = (value) => setAnswers((current) => ({
    ...current,
    interests: current.interests.includes(value)
      ? current.interests.filter((item) => item !== value)
      : [...current.interests, value],
  }));

  const reset = () => {
    setAnswers({ interests: [] });
    setStep(0);
    setShowResults(false);
  };

  if (showResults) {
    return (
      <div className="scheme-finder-page">
        <div className="container">
          <div className="scheme-results">
            <div className="scheme-results-header">
              <div><span className="eyebrow">Personalised results</span><h1>Government schemes to explore</h1></div>
              <button className="btn btn-secondary" onClick={reset}><RotateCcw size={17} /> Start again</button>
            </div>
            {matches.length ? (
              <div className="scheme-grid">
                {matches.map((scheme) => (
                  <article className="scheme-card glass-card" key={scheme.name}>
                    <div className="scheme-card-head"><h3>{scheme.name}</h3><Landmark size={20} /></div>
                    <p className="scheme-benefit">{scheme.benefit}</p>
                    <div className="scheme-section"><strong>Likely eligibility</strong><p>{scheme.income}</p></div>
                    <div className="scheme-section">
                      <strong>Documents usually required</strong>
                      <ul>{scheme.documents.map((document) => <li key={document}>{document}</li>)}</ul>
                    </div>
                    <div className="scheme-links">
                      <a href={scheme.official} target="_blank" rel="noreferrer"><ExternalLink size={14} /> Official application/eligibility</a>
                      <a href={`https://www.youtube.com/results?search_query=${encodeURIComponent(scheme.name + ' official application guide')}`} target="_blank" rel="noreferrer"><Play size={14} /> YouTube reference</a>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="scheme-empty glass-card">
                <h2>No strong match yet</h2>
                <p>Try the myScheme official search to check state and current eligibility rules.</p>
                <a className="btn btn-primary" href="https://www.myscheme.gov.in/" target="_blank" rel="noreferrer">Open myScheme</a>
              </div>
            )}
            <p style={{ marginTop: 16, fontSize: '0.82rem' }}>Eligibility and application availability can change. Always verify documents and live rules on the official scheme portal before applying.</p>
          </div>
        </div>
      </div>
    );
  }

  const current = steps[step];
  return (
    <div className="scheme-finder-page">
      <div className="container">
        <section className="scheme-hero glass-card">
          <div><span className="eyebrow">Find benefits you may qualify for</span><h1>Government Scheme Finder</h1><p>Answer a few questions — no document or bank login required.</p></div>
          <Landmark size={44} />
        </section>
        <section className="scheme-wizard glass-card">
          <div className="scheme-progress"><div style={{ width: `${((step + 1) / (steps.length + 1)) * 100}%` }} /></div>
          {step < steps.length ? (
            <div className="scheme-step">
              <h2>{current.title}</h2>
              <p>Choose the closest answer.</p>
              <div className="scheme-options">
                {current.options.map((option) => (
                  <button key={option} className={`scheme-option ${answers[current.key] === option ? 'active' : ''}`} onClick={() => selectAnswer(current.key, option)}>{option}</button>
                ))}
              </div>
              <div className="scheme-actions">
                {step > 0 && <button className="btn btn-secondary" onClick={() => setStep(step - 1)}><ArrowLeft size={17} /> Back</button>}
                <button className="btn btn-primary" disabled={!answers[current.key]} onClick={() => setStep(step + 1)}>Next <ArrowRight size={17} /></button>
              </div>
            </div>
          ) : (
            <div className="scheme-step">
              <h2>Which benefits are you interested in?</h2>
              <p>Select one or more. This helps rank the recommendations.</p>
              <div className="scheme-options">
                {interests.map((interest) => (
                  <button key={interest} className={`scheme-option ${answers.interests.includes(interest) ? 'active' : ''}`} onClick={() => toggleInterest(interest)}>{interest}</button>
                ))}
              </div>
              <div className="scheme-actions">
                <button className="btn btn-secondary" onClick={() => setStep(step - 1)}><ArrowLeft size={17} /> Back</button>
                <button className="btn btn-primary" disabled={!answers.interests.length} onClick={() => setShowResults(true)}>Find schemes <ArrowRight size={17} /></button>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
