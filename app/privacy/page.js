export default function Privacy() {
  return (
    <div style={{maxWidth:800,margin:'0 auto',padding:'48px 24px',background:'#0a0a0f',color:'#e8e8f0',fontFamily:'system-ui,sans-serif',minHeight:'100vh',lineHeight:1.7}}>
      <h1 style={{fontSize:36,fontWeight:700,marginBottom:8}}>Privacy Policy</h1>
      <p style={{color:'#888',marginBottom:32}}>Last updated: April 4, 2026</p>

      <p style={{marginBottom:24}}>
        This Privacy Policy describes how Cain Union LLC and its affiliated brands, including Juke&apos;s Diner, 
        Bel Air Intel, Policy Horizon, and Nano (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;), collect, use, and protect your 
        personal information when you use our websites, applications, and services.
      </p>

      <h2 style={{fontSize:24,fontWeight:600,marginTop:32,marginBottom:12}}>1. Information We Collect</h2>
      
      <h3 style={{fontSize:18,fontWeight:600,marginTop:20,marginBottom:8}}>Information You Provide</h3>
      <ul style={{paddingLeft:24,marginBottom:16}}>
        <li>Account information (name, email address, password)</li>
        <li>Financial information when using Nano (transaction data, account balances, budget categories)</li>
        <li>Communications and messages submitted through our dashboard or chat features</li>
        <li>Event booking information (name, email, phone, event details)</li>
        <li>Employment and franchise application information</li>
      </ul>

      <h3 style={{fontSize:18,fontWeight:600,marginTop:20,marginBottom:8}}>Information Collected Automatically</h3>
      <ul style={{paddingLeft:24,marginBottom:16}}>
        <li>Usage data (pages visited, features used, timestamps)</li>
        <li>Device information (browser type, operating system)</li>
        <li>IP address and approximate location</li>
      </ul>

      <h3 style={{fontSize:18,fontWeight:600,marginTop:20,marginBottom:8}}>Information from Third Parties</h3>
      <ul style={{paddingLeft:24,marginBottom:16}}>
        <li>Financial account data through Stripe Financial Connections (account balances, transaction history) — only when you explicitly authorize the connection</li>
        <li>Authentication data from Supabase (our authentication provider)</li>
      </ul>

      <h2 style={{fontSize:24,fontWeight:600,marginTop:32,marginBottom:12}}>2. How We Use Your Information</h2>
      <ul style={{paddingLeft:24,marginBottom:16}}>
        <li>To provide and improve our services</li>
        <li>To process event bookings and franchise inquiries</li>
        <li>To display your financial data within the Nano application (your data is only visible to you)</li>
        <li>To power AI-assisted features (chat, brain dump, operational tools)</li>
        <li>To communicate with you about your account or our services</li>
        <li>To comply with legal obligations</li>
      </ul>

      <h2 style={{fontSize:24,fontWeight:600,marginTop:32,marginBottom:12}}>3. How We Protect Your Information</h2>
      <ul style={{paddingLeft:24,marginBottom:16}}>
        <li>All data is transmitted over HTTPS (TLS encryption)</li>
        <li>Financial data is stored in Supabase with Row Level Security — only authenticated users can access their own data</li>
        <li>Stripe API keys are stored server-side and never exposed to browsers</li>
        <li>Stripe Financial Connections operates in read-only mode — we cannot move, transfer, or modify your funds</li>
        <li>Passwords are hashed and never stored in plain text</li>
        <li>We do not sell your personal information to third parties</li>
      </ul>

      <h2 style={{fontSize:24,fontWeight:600,marginTop:32,marginBottom:12}}>4. Data Sharing</h2>
      <p style={{marginBottom:16}}>
        We do not sell, rent, or trade your personal information. We share data only with:
      </p>
      <ul style={{paddingLeft:24,marginBottom:16}}>
        <li><strong>Stripe</strong> — for financial account connections and payment processing</li>
        <li><strong>Supabase</strong> — for data storage and authentication</li>
        <li><strong>Vercel</strong> — for application hosting</li>
        <li><strong>OpenAI</strong> — for AI-powered chat features (messages are processed but not used to train models)</li>
        <li><strong>Law enforcement</strong> — only when required by law</li>
      </ul>

      <h2 style={{fontSize:24,fontWeight:600,marginTop:32,marginBottom:12}}>5. Your Rights</h2>
      <p style={{marginBottom:16}}>You have the right to:</p>
      <ul style={{paddingLeft:24,marginBottom:16}}>
        <li>Access your personal data</li>
        <li>Correct inaccurate data</li>
        <li>Delete your account and associated data</li>
        <li>Disconnect linked financial accounts at any time through Stripe</li>
        <li>Export your data</li>
        <li>Opt out of non-essential communications</li>
      </ul>

      <h2 style={{fontSize:24,fontWeight:600,marginTop:32,marginBottom:12}}>6. Data Retention</h2>
      <p style={{marginBottom:16}}>
        We retain your data for as long as your account is active. If you delete your account, we will 
        remove your personal data within 30 days, except where retention is required by law.
      </p>

      <h2 style={{fontSize:24,fontWeight:600,marginTop:32,marginBottom:12}}>7. Cookies</h2>
      <p style={{marginBottom:16}}>
        We use essential cookies for authentication and session management. We do not use advertising 
        or tracking cookies.
      </p>

      <h2 style={{fontSize:24,fontWeight:600,marginTop:32,marginBottom:12}}>8. Children&apos;s Privacy</h2>
      <p style={{marginBottom:16}}>
        Our services are not intended for children under 13. We do not knowingly collect personal 
        information from children under 13.
      </p>

      <h2 style={{fontSize:24,fontWeight:600,marginTop:32,marginBottom:12}}>9. Changes to This Policy</h2>
      <p style={{marginBottom:16}}>
        We may update this Privacy Policy from time to time. We will notify you of material changes by 
        posting the updated policy on this page with a revised date.
      </p>

      <h2 style={{fontSize:24,fontWeight:600,marginTop:32,marginBottom:12}}>10. Contact Us</h2>
      <p style={{marginBottom:16}}>
        If you have questions about this Privacy Policy or your data, contact us at:
      </p>
      <p style={{marginBottom:8}}><strong>Cain Union LLC</strong></p>
      <p style={{marginBottom:8}}>Email: privacy@cainunion.com</p>
      <p style={{marginBottom:8}}>Nashville, TN</p>

      <div style={{marginTop:48,paddingTop:24,borderTop:'1px solid #222',color:'#666',fontSize:14}}>
        <p>© 2026 Cain Union LLC. All rights reserved.</p>
      </div>
    </div>
  );
}
