import React, { useState } from 'react';
import { 
  User, 
  CreditCard, 
  Handshake, 
  Camera, 
  Globe, 
  Copy, 
  Check, 
  Download,
  DollarSign,
  Link as LinkIcon,
  Share2,
  QrCode,
  Shield,
  Zap,
  Crown,
  CheckCircle2,
  X
} from 'lucide-react';

interface ProfileProps {
  isOffline: boolean;
  language: string;
  setLanguage: (lang: string) => void;
}

const Profile: React.FC<ProfileProps> = ({ isOffline, language, setLanguage }) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'billing' | 'referrals'>('profile');
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [currentPlan, setCurrentPlan] = useState('Gold');

  const handleCopyCode = () => {
    navigator.clipboard.writeText('GYM2024');
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText('https://gymix.com/join?ref=GYM2024');
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const supportedLanguages = [
    'English', 'Hindi', 'Bengali', 'Telugu', 'Marathi', 
    'Tamil', 'Urdu', 'Gujarati', 'Kannada', 'Malayalam'
  ];

  const plans = [
    {
      name: 'Basic',
      price: '₹1,500',
      period: '/mo',
      color: 'bg-slate-100 text-slate-700',
      icon: <Shield size={20} />,
      features: ['Gym Floor Access', 'Locker Room Access', 'Standard Hours (6AM - 9PM)']
    },
    {
      name: 'Silver',
      price: '₹2,500',
      period: '/mo',
      color: 'bg-slate-200 text-slate-800',
      icon: <Zap size={20} />,
      features: ['All Basic Features', 'Group Classes (Yoga/Zumba)', 'Extended Hours (5AM - 11PM)', '1 Guest Pass/Month']
    },
    {
      name: 'Gold',
      price: '₹4,000',
      period: '/mo',
      color: 'bg-amber-100 text-amber-700',
      icon: <Crown size={20} />,
      features: ['All Silver Features', '24/7 Access', 'Sauna & Steam Room', '1 Personal Training Session/Mo', 'Nutritional Guidance']
    }
  ];

  const renderSidebar = () => (
    <div className="w-full md:w-64 space-y-1">
      <button
        onClick={() => setActiveTab('profile')}
        className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
          activeTab === 'profile'
            ? 'bg-indigo-600 text-white shadow-md'
            : 'text-slate-600 hover:bg-slate-100'
        }`}
      >
        <User size={18} />
        My Profile
      </button>
      <button
        onClick={() => setActiveTab('billing')}
        className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
          activeTab === 'billing'
            ? 'bg-indigo-600 text-white shadow-md'
            : 'text-slate-600 hover:bg-slate-100'
        }`}
      >
        <CreditCard size={18} />
        Billing & Plans
      </button>
      <button
        onClick={() => setActiveTab('referrals')}
        className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
          activeTab === 'referrals'
            ? 'bg-indigo-600 text-white shadow-md'
            : 'text-slate-600 hover:bg-slate-100'
        }`}
      >
        <Handshake size={18} />
        My Referrals
        {activeTab !== 'referrals' && <span className="ml-auto bg-emerald-500 text-white text-[10px] px-1.5 py-0.5 rounded font-bold">EARN $</span>}
      </button>
    </div>
  );

  const renderMyProfile = () => (
    <div className="space-y-6">
      <div className="bg-white text-slate-900 rounded-xl shadow-sm border border-slate-200 p-6 md:p-8">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="flex-1 space-y-8">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-slate-900">My Profile</h2>
              <p className="text-slate-500 text-sm mt-1">Manage your account settings and preferences.</p>
            </div>

            {/* Avatar Section */}
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 rounded-full bg-indigo-600 flex items-center justify-center text-3xl font-bold relative group cursor-pointer text-white">
                SC
                <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Camera size={24} className="text-white" />
                </div>
              </div>
              <div>
                <button className="text-indigo-600 hover:text-indigo-700 text-sm font-medium transition-colors">Change Avatar</button>
                <p className="text-slate-500 text-xs mt-1">Recommended: 400x400px</p>
              </div>
            </div>

            {/* Language */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                <Globe size={14} /> System Language
              </label>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {supportedLanguages.map(lang => (
                  <button 
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    className={`px-3 py-2 rounded-lg border text-sm transition-all truncate ${
                      language === lang 
                        ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm' 
                        : 'bg-white border-slate-300 text-slate-600 hover:bg-slate-50 hover:border-slate-400'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>

            {/* Form Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Full Name</label>
                <input type="text" defaultValue="Sarah Connor" className="w-full bg-white border border-slate-300 rounded-lg px-4 py-2.5 text-slate-900 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Phone Number</label>
                <input type="tel" defaultValue="(555) 019-2834" className="w-full bg-white border border-slate-300 rounded-lg px-4 py-2.5 text-slate-900 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors" />
              </div>
            </div>
            
            <div className="pt-6 border-t border-slate-200 flex justify-end">
              <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-2.5 rounded-lg font-medium transition-colors shadow-lg shadow-indigo-900/20">
                Save Changes
              </button>
            </div>
          </div>

          {/* Digital ID Card */}
          <div className="w-full md:w-80 shrink-0">
             <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden border border-slate-700">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                
                <div className="flex justify-between items-start mb-6 relative z-10">
                   <div>
                      <h3 className="font-bold text-lg">Gymix Member</h3>
                      <p className="text-slate-400 text-xs uppercase tracking-wider">Digital Access Pass</p>
                   </div>
                   <ActivityIcon />
                </div>

                <div className="bg-white rounded-xl p-4 mb-6 shadow-inner flex items-center justify-center">
                   <img 
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=MEMBER:M001:ACTIVE`}
                      alt="Member QR" 
                      className="w-40 h-40 mix-blend-multiply"
                   />
                </div>

                <div className="space-y-1 text-center relative z-10">
                   <p className="text-xl font-bold tracking-widest font-mono">M001-9X2</p>
                   <p className="text-emerald-400 text-sm font-bold flex items-center justify-center gap-1">
                     <CheckCircle2 size={14} /> Active Status
                   </p>
                </div>
                
                <div className="mt-6 pt-4 border-t border-white/10 flex justify-between text-xs text-slate-400">
                   <span>Plan: <span className="text-white font-medium">{currentPlan}</span></span>
                   <span>Exp: <span className="text-white font-medium">Oct 2024</span></span>
                </div>
             </div>
             <p className="text-center text-xs text-slate-500 mt-3">Scan this code at the entrance for automated check-in.</p>
          </div>
        </div>
      </div>
    </div>
  );

  const ActivityIcon = () => (
    <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/30">
       <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-white">
          <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
       </svg>
    </div>
  );

  const renderBilling = () => (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 md:p-8 space-y-8 relative">
      <div>
         <h2 className="text-2xl font-bold text-slate-900">Billing & Plans</h2>
         <p className="text-slate-500 text-sm mt-1">Manage your subscription and payment methods.</p>
      </div>

      {/* Current Plan Card */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
         <div>
           <div className="flex items-center gap-3 mb-2">
             <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-2 py-1 rounded">CURRENT PLAN</span>
             <span className="text-sm text-slate-500">Billed Monthly</span>
           </div>
           <h3 className="text-2xl font-bold text-slate-900">{currentPlan} Membership</h3>
           <p className="text-slate-500 mt-1">Next billing date: <span className="font-medium text-slate-900">Oct 24, 2024</span></p>
         </div>
         <div className="flex items-center gap-3">
            <button className="px-4 py-2 bg-white border border-slate-300 text-slate-700 font-medium rounded-lg hover:bg-slate-100 transition-colors">
              Cancel Plan
            </button>
            <button 
              onClick={() => setShowUpgradeModal(true)}
              className="px-4 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-500/20"
            >
              Upgrade Plan
            </button>
         </div>
      </div>

      {/* Payment Method */}
      <div>
        <h3 className="text-lg font-bold text-slate-900 mb-4">Payment Method</h3>
        <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:border-indigo-400 transition-colors cursor-pointer group">
           <div className="flex items-center gap-4">
              <div className="w-12 h-8 bg-slate-800 rounded flex items-center justify-center text-white text-xs font-bold">VISA</div>
              <div>
                 <p className="font-medium text-slate-900">Visa ending in 4242</p>
                 <p className="text-xs text-slate-500">Expiry 12/2025</p>
              </div>
           </div>
           <button className="text-indigo-600 font-medium text-sm hover:underline">Edit</button>
        </div>
        <button className="mt-3 text-sm font-medium text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
          + Add New Payment Method
        </button>
      </div>

      {/* Invoice History */}
      <div>
        <h3 className="text-lg font-bold text-slate-900 mb-4">Invoice History</h3>
        <div className="border border-slate-200 rounded-lg overflow-hidden">
           <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
                 <tr>
                    <th className="px-4 py-3">Date</th>
                    <th className="px-4 py-3">Amount</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Invoice</th>
                 </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                 {[
                   { date: 'Oct 24, 2023', amount: '₹4,000.00', status: 'Paid' },
                   { date: 'Sep 24, 2023', amount: '₹4,000.00', status: 'Paid' },
                   { date: 'Aug 24, 2023', amount: '₹4,000.00', status: 'Paid' },
                 ].map((inv, idx) => (
                   <tr key={idx} className="hover:bg-slate-50">
                      <td className="px-4 py-3 text-slate-700">{inv.date}</td>
                      <td className="px-4 py-3 font-medium text-slate-900">{inv.amount}</td>
                      <td className="px-4 py-3">
                        <span className="bg-emerald-100 text-emerald-700 text-xs px-2 py-0.5 rounded-full font-medium">
                          {inv.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                         <button className="text-slate-400 hover:text-slate-600 transition-colors">
                           <Download size={16} />
                         </button>
                      </td>
                   </tr>
                 ))}
              </tbody>
           </table>
        </div>
      </div>

      {/* Upgrade Modal */}
      {showUpgradeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
             <div className="p-6 border-b border-slate-100 flex justify-between items-center sticky top-0 bg-white z-10">
                <h3 className="text-xl font-bold text-slate-900">Upgrade Your Membership</h3>
                <button onClick={() => setShowUpgradeModal(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                   <X size={24} className="text-slate-500" />
                </button>
             </div>
             
             <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                {plans.map((plan) => {
                   const isCurrent = currentPlan === plan.name;
                   return (
                      <div 
                        key={plan.name} 
                        className={`border rounded-xl p-6 flex flex-col relative transition-all ${
                          isCurrent 
                            ? 'border-indigo-600 ring-1 ring-indigo-600 bg-indigo-50/50' 
                            : 'border-slate-200 hover:border-indigo-300 hover:shadow-lg'
                        }`}
                      >
                         {isCurrent && (
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-indigo-600 text-white text-[10px] font-bold px-3 py-1 rounded-full">
                               CURRENT PLAN
                            </div>
                         )}
                         <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${plan.color}`}>
                            {plan.icon}
                         </div>
                         <h4 className="text-lg font-bold text-slate-900">{plan.name}</h4>
                         <div className="mt-2 mb-6">
                            <span className="text-3xl font-bold text-slate-900">{plan.price}</span>
                            <span className="text-slate-500 text-sm">{plan.period}</span>
                         </div>
                         
                         <ul className="space-y-3 mb-8 flex-1">
                            {plan.features.map((feat, i) => (
                               <li key={i} className="flex items-start gap-3 text-sm text-slate-600">
                                  <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                                  <span className="leading-tight">{feat}</span>
                               </li>
                            ))}
                         </ul>
                         
                         <button 
                           onClick={() => {
                              if (!isCurrent) {
                                setCurrentPlan(plan.name);
                                setShowUpgradeModal(false);
                                alert(`Successfully upgraded to ${plan.name}!`);
                              }
                           }}
                           disabled={isCurrent}
                           className={`w-full py-2.5 rounded-lg font-bold text-sm transition-colors ${
                              isCurrent 
                                 ? 'bg-slate-200 text-slate-500 cursor-not-allowed' 
                                 : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md'
                           }`}
                         >
                            {isCurrent ? 'Current Plan' : 'Select Plan'}
                         </button>
                      </div>
                   );
                })}
             </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderReferrals = () => (
    <div className="space-y-6">
       <div className="bg-gradient-to-r from-violet-600 to-indigo-600 rounded-xl p-8 text-white shadow-lg relative overflow-hidden">
          <div className="relative z-10">
             <h2 className="text-3xl font-bold mb-2">Refer a Gym Member</h2>
             <p className="text-indigo-100 max-w-lg mb-8 leading-relaxed">
               Invite new members to Gymix. Referrer gets <span className="font-bold text-white text-lg">$100</span> credit, and the new member gets <span className="font-bold text-white text-lg">20% OFF</span> their first year.
             </p>
             
             <div className="flex flex-col xl:flex-row gap-6">
                <div className="flex-1 space-y-4">
                    {/* Referral Code */}
                    <div className="bg-white/10 backdrop-blur-sm border border-white/20 p-4 rounded-lg flex items-center justify-between group transition-colors hover:bg-white/15">
                       <div>
                           <p className="text-indigo-200 text-xs font-bold uppercase tracking-wider mb-1">Your Referral Code</p>
                           <code className="text-2xl font-mono font-bold tracking-widest">GYM2024</code>
                       </div>
                       <button 
                         onClick={handleCopyCode}
                         className="p-3 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
                         title="Copy Code"
                       >
                         {copiedCode ? <Check size={20} className="text-emerald-400" /> : <Copy size={20} />}
                       </button>
                    </div>

                    {/* Referral Link */}
                    <div className="bg-white/10 backdrop-blur-sm border border-white/20 p-4 rounded-lg group transition-colors hover:bg-white/15 relative">
                       <div className="flex justify-between items-center mb-2">
                         <p className="text-indigo-200 text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                           <LinkIcon size={12} /> Share Signup Link
                         </p>
                         <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-bold px-1.5 py-0.5 rounded border border-emerald-500/30">GIVES 20% OFF</span>
                       </div>
                       <div className="flex items-center gap-2">
                          <input 
                            readOnly 
                            value="https://gymix.com/join?ref=GYM2024" 
                            className="bg-indigo-900/30 border border-indigo-400/30 rounded px-3 py-2 text-sm text-indigo-50 w-full outline-none focus:border-indigo-300 transition-colors truncate"
                          />
                          <button 
                            onClick={handleCopyLink}
                            className="p-2 bg-indigo-600 hover:bg-indigo-500 rounded-lg transition-colors flex-shrink-0"
                            title="Copy Link"
                          >
                            {copiedLink ? <Check size={18} /> : <Copy size={18} />}
                          </button>
                       </div>
                    </div>
                </div>

                {/* Stats */}
                <div className="flex-1 flex gap-4">
                   <div className="bg-white text-indigo-900 p-6 rounded-lg flex-1 text-center flex flex-col justify-center shadow-lg">
                      <div className="flex items-center justify-center text-emerald-600 mb-2"><DollarSign size={24}/></div>
                      <p className="text-3xl font-bold mb-1">$400</p>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">Total Earned</p>
                   </div>
                   <div className="bg-white text-indigo-900 p-6 rounded-lg flex-1 text-center flex flex-col justify-center shadow-lg">
                      <div className="flex items-center justify-center text-blue-600 mb-2"><User size={24}/></div>
                      <p className="text-3xl font-bold mb-1">4</p>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">Members Joined</p>
                   </div>
                </div>
             </div>
          </div>
          {/* Decorative */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white opacity-5 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-400 opacity-10 rounded-full translate-y-1/3 -translate-x-1/4 blur-3xl"></div>
       </div>

       <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h3 className="font-bold text-slate-900 mb-4">Your Member Referrals</h3>
          <div className="space-y-4">
             {[
               { name: 'Amit Patel', date: 'Oct 12, 2023', status: 'Active', reward: '$100.00' },
               { name: 'Sarah Jenkins', date: 'Sep 28, 2023', status: 'Active', reward: '$100.00' },
               { name: 'Rajiv Kumar', date: 'Sep 15, 2023', status: 'Pending', reward: '$0.00' },
               { name: 'Priya Sharma', date: 'Aug 02, 2023', status: 'Active', reward: '$100.00' },
               { name: 'Mike Ross', date: 'Jul 10, 2023', status: 'Active', reward: '$100.00' },
             ].map((ref, i) => (
               <div key={i} className="flex items-center justify-between p-4 border border-slate-100 rounded-lg hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-3">
                     <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-sm">
                       {ref.name.charAt(0)}
                     </div>
                     <div>
                        <p className="font-semibold text-slate-900 text-sm">{ref.name}</p>
                        <p className="text-xs text-slate-500">Joined {ref.date}</p>
                     </div>
                  </div>
                  <div className="text-right">
                     <p className={`text-sm font-bold ${ref.status === 'Active' ? 'text-emerald-600' : 'text-slate-400'}`}>{ref.reward}</p>
                     <span className={`text-[10px] uppercase font-bold px-1.5 py-0.5 rounded ${
                        ref.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                     }`}>{ref.status}</span>
                  </div>
               </div>
             ))}
          </div>
       </div>
    </div>
  );

  return (
    <div className="flex flex-col md:flex-row gap-6 md:gap-8 max-w-6xl mx-auto">
      {/* Sidebar Navigation */}
      <div className="md:sticky md:top-6 self-start">
         <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-2 md:bg-transparent md:shadow-none md:border-none">
            {renderSidebar()}
         </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0">
        {activeTab === 'profile' && renderMyProfile()}
        {activeTab === 'billing' && renderBilling()}
        {activeTab === 'referrals' && renderReferrals()}
      </div>
    </div>
  );
};

export default Profile;