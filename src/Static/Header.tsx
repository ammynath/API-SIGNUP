import { useTheme, useUser } from "../Context/AppContext"


const Header: React.FC = () => {
    const {theme, toggleTheme} = useTheme();
    const {logOut, user} = useUser();
    return (
      <header className={`p-4 border-b-2 ${
       theme === 'dark' 
        ? 'bg-gray-800 text-white border-gray-600' 
        : 'bg-white text-gray-800 border-gray-200'
     }`}>
        <div className="flex justify-between items-center max-w-4xl mx-auto">
            <h1 className="flex font-bold text-2xl">my application</h1>

            <div className="flesx items-center gap-4">
                <span>welcome,{user.name}</span>

                <button onClick={toggleTheme} className={`px-3 py-1 transition-colors rounded ${theme === "dark" ? "bg-gray-500 text-white border-gray-600" : "bg-gray-50 text-gray-50 border-gray-50"}`}>
                    {theme === "dark" ? "🌙" : "🌞"}
                </button>

                <button onClick={logOut} className="px-3 py-1 rounded transition-colors bg-red-500 text-white hover:bg-red-600 ">logout</button>
            </div>
        </div>
     </header>
    )
}

export default Header