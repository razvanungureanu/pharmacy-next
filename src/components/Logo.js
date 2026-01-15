import { Plus, HeartPulse } from "lucide-react";

export default function Logo({ className = "" }) {
    return (
        <div className={`flex items-center gap-2 ${className}`}>
            <div className="relative flex items-center justify-center w-10 h-10 bg-gradient-to-br from-teal-500 to-teal-700 rounded-xl shadow-lg transform rotate-3 hover:rotate-6 transition-transform duration-300">
                <HeartPulse className="text-white w-6 h-6 absolute" />
                <div className="absolute top-0 right-0 w-3 h-3 bg-green-400 rounded-full border-2 border-white transform translate-x-1/3 -translate-y-1/3"></div>
            </div>
            <div className="flex flex-col leading-none">
                <span className="text-xl font-extrabold text-gray-900 tracking-tight">
                    Pharma<span className="text-teal-600">Connect</span>
                </span>
                <span className="text-[0.65rem] font-medium text-gray-500 uppercase tracking-widest ml-0.5">
                    Community Health
                </span>
            </div>
        </div>
    );
}
