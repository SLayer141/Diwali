export default function TestPage() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-white mb-4">
          Test Page
        </h1>
        <p className="text-xl text-white/80">
          If you can see this, Next.js is working
        </p>
        <div 
          className="text-4xl font-bold mt-8"
          style={{
            background: 'linear-gradient(to right, #FFD700, #FF6B35, #DC143C)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}
        >
          Happy Diwali
        </div>
      </div>
    </div>
  );
}