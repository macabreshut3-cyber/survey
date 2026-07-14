export default function StarryBackground() {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden bg-[#050814]">
      {/* Deep radial gradient to simulate space */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#111836] via-[#050814] to-black opacity-80" />
      
      {/* Light beams */}
      <div className="absolute bottom-0 left-1/4 w-[20vw] h-[70vh] bg-blue-400 opacity-20 blur-[100px] rounded-full mix-blend-screen" />
      <div className="absolute bottom-0 right-1/4 w-[20vw] h-[70vh] bg-fuchsia-400 opacity-20 blur-[100px] rounded-full mix-blend-screen" />
      
      {/* CSS Stars - using a simple scattered approach */}
      <div className="absolute inset-0" style={{ background: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Ccircle cx=%2210%22 cy=%2210%22 r=%221%22 fill=%22%23ffffff%22 opacity=%220.3%22/%3E%3Ccircle cx=%2250%22 cy=%2280%22 r=%221.5%22 fill=%22%23ffffff%22 opacity=%220.5%22/%3E%3Ccircle cx=%22140%22 cy=%2230%22 r=%220.5%22 fill=%22%23ffffff%22 opacity=%220.8%22/%3E%3Ccircle cx=%22180%22 cy=%22150%22 r=%221%22 fill=%22%23ffffff%22 opacity=%220.4%22/%3E%3Ccircle cx=%2280%22 cy=%22180%22 r=%221%22 fill=%22%23ffffff%22 opacity=%220.6%22/%3E%3C/svg%3E")' }} />
    </div>
  );
}
