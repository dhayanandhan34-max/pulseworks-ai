
function App() {
  return (
    <div className="min-h-screen bg-[#f1f0e9] flex items-center justify-center px-5">

      <div className="w-full max-w-[400px] bg-[#fffefa] rounded-[28px] px-8 py-10 shadow-sm">

        <h1 className="text-2xl font-semibold text-[#263b32]">
          PulseWorks AI
        </h1>

        <p className="text-sm text-gray-500 mt-2 mb-8">
          Welcome back. Sign in to continue.
        </p>

        <div className="mb-5">
          <label className="text-sm text-[#34483d] block mb-2">
            Email address
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            className="w-full rounded-full border border-[#d8ded5] bg-[#fafaf6] px-5 py-3 text-sm outline-none focus:border-[#526d5b]"
          />
        </div>

        <div className="mb-4">
          <label className="text-sm text-[#34483d] block mb-2">
            Password
          </label>

          <input
            type="password"
            placeholder="Enter your password"
            className="w-full rounded-full border border-[#d8ded5] bg-[#fafaf6] px-5 py-3 text-sm outline-none focus:border-[#526d5b]"
          />
        </div>

        <div className="text-right mb-7">
          <a href="#" className="text-sm text-[#526d5b]">
            Forgot password?
          </a>
        </div>

        <button className="w-full rounded-full bg-[#344f40] text-white py-3 text-sm hover:bg-[#263b32] transition">
          Sign in
        </button>

        <p className="text-center text-sm text-gray-500 mt-7">
          Don't have an account?
          <a href="#" className="text-[#344f40] font-semibold ml-1">
            Sign up
          </a>
        </p>

      </div>
    </div>
  )
}

export default App
