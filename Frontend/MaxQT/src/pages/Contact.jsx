import MaxQT from '../assets/MaxQT.png';

const contactDetails = [
    {
        icon: (
            <svg className="w-7 h-7 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.993 1.993 0 01-2.827 0l-4.243-4.243a8 8 0 1111.313 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
        ),
        title: "Location",
        desc: "1140 Old-Mig,BHEL TOWNSHIP, Lingampally, Hyderabad Telanagana.",
        mapEmbed: (
            <iframe
                title="Google Maps Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.7826873658383!2d78.39540811485267!3d17.44736880786187!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcc36562eb0dcff%3A0x1b05be8046c23645!2sBHEL%20Township%2C%20Hyderabad%2C%20Telangana%20500006!5e0!3m2!1sen!2sin!4v1695219600000!5m2!1sen!2sin"
                width="100%"
                height="180"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-md mt-4"
            ></iframe>
        )
    },
    {
        icon: (
            <svg className="w-7 h-7 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12V8a4 4 0 10-8 0v4M6 12h12v8a2 2 0 01-2 2H8a2 2 0 01-2-2v-8z" />
            </svg>
        ),
        title: "Email",
        desc: "info@maxqt.com"
    },
    {
        icon: (
            <svg className="w-7 h-7 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.6a2 2 0 011.7.89l1.64 2.45c.37.55.92.85 1.53.85h4.53a2 2 0 012 2v3.6a2 2 0 01-.89 1.7l-2.45 1.64a2 2 0 01-1.7.45h-4.53a2 2 0 01-2-2V8.53A2 2 0 015 7.64L3.64 6a2 2 0 01-.45-1.7V5z" />
            </svg>
        ),
        title: "Call",
        desc: "+91 98745 45698\n+91 92145 54790\n+91 98745 98790"
    },
];

const Contact = () => {
    return (
        <div className="min-h-screen flex items-center px-2 py-8">
            <div className="max-w-5xl w-full mx-auto flex flex-col lg:flex-row overflow-hidden ">
                {/* Left: Contact Info Block */}
                <div className="w-full lg:w-1/3 flex flex-col justify-center p-8 gap-8">
                    {/* <img src={MaxQT} alt="Office location" className="mb-6 shadow-lg max-w-full object-cover" /> */}
                    {contactDetails.map((detail, idx) => (
                        <div key={idx} className="flex flex-col mb-6">
                            <div className="flex items-center">
                                <span className="mr-3">{detail.icon}</span>
                                <div>
                                    <div className="text-lg font-semibold">{detail.title}:</div>
                                    <div className="text-gray-700 whitespace-pre-line">{detail.desc}</div>
                                </div>
                            </div>
                            {detail.mapEmbed && detail.mapEmbed}
                        </div>
                    ))}
                </div>

                {/* Right: Enquiry Form */}
                <div className="w-full lg:w-2/3 bg-white flex flex-col justify-center p-8">
                    <h2 className="text-3xl font-semibold text-gray-800 mb-6 text-center">Get in Touch</h2>
                    <form className="space-y-6 w-full max-w-lg mx-auto">
                        <div className="flex flex-col md:flex-row gap-4">
                            <input
                                type="text"
                                className="flex-1 border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-red-400"
                                placeholder="Your Name"
                                required
                            />
                            <input
                                type="email"
                                className="flex-1 border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-red-400"
                                placeholder="Your Email"
                                required
                            />
                        </div>
                        <input
                            type="text"
                            className="border border-gray-300 px-4 py-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-red-400"
                            placeholder="Subject"
                        />
                        <textarea
                            className="border border-gray-300 px-4 py-2 rounded w-full min-h-[120px] focus:outline-none focus:ring-2 focus:ring-red-400"
                            placeholder="Message"
                            required
                        />
                        <button
                            type="submit"
                            className="bg-red-600 text-white font-medium px-7 py-2 hover:bg-red-700 transition w-full mt-4 shadow"
                        >
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Contact;
