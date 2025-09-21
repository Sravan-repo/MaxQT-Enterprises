import MaxQT from '../assets/MaxQT.png';
import { MdEmail } from "react-icons/md";
import { FiPhone } from "react-icons/fi";
import { HiOutlineLocationMarker } from "react-icons/hi";

const locationItem = {
    icon: <HiOutlineLocationMarker className="w-7 h-7 text-green-400" />,
    title: "Location",
    desc: (
        <address className="not-italic whitespace-pre-line text-gray-700 mt-1">
            Old-Mig,
            {"\n"}BHEL TOWNSHIP,
            {"\n"}Lingampally,
            {"\n"}Hyderabad,
            {"\n"}Telangana-32.
        </address>
    ),
    mapEmbed: (
        <iframe
            title="Google Maps Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.7826873658383!2d78.39540811485267!3d17.44736880786187!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcc36562eb0dcff%3A0x1b05be8046c23645!2sBHEL%20Township%2C%20Hyderabad%2C%20Telangana%20500006!5e0!3m2!1sen!2sin!4v1695219600000!5m2!1sen!2sin"
            width="100%"
            height="200"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="rounded-md mt-4 shadow-md"
        />
    ),
};

const contactDetails = [
    {
        icon: <MdEmail className="w-7 h-7 text-yellow-400 flex-shrink-0" />,
        title: "Email us",
        desc: "info@maxqt.com\nmarketing@maxqt.com",
    },
    {
        icon: <FiPhone className="w-7 h-7 text-black flex-shrink-0" />,
        title: "Call us",
        desc: "+91 98924 66259\n+91 91591 11490",
    },
    locationItem,
];

const Contact = () => {
    return (
        <main className="min-h-screen px-4 py-12 flex flex-col items-center justify-center ">
            <div className="max-w-6xl w-full space-y-12">
                {/* Enquiry Form: Full width on top */}
                <section className=" p-8  ">
                    <h2 className="text-3xl font-semibold text-gray-800 mb-8 uppercase text-center">
                        Get in Touch
                    </h2>

                    <form action="#" className="max-w-xl mx-auto space-y-6">
                        <div className="flex flex-col md:flex-row gap-6">
                            <input
                                type="text"
                                name="name"
                                id="name"
                                className="flex-1 border border-gray-300   px-4 py-3"
                                placeholder="Your Name"
                                required
                            />
                            <input
                                type="email"
                                name="email"
                                id="email"
                                className="flex-1 border border-gray-300   px-4 py-3"
                                placeholder="Your Email"
                                required
                            />
                        </div>

                        <input
                            type="text"
                            name="subject"
                            id="subject"
                            className="w-full border border-gray-300  px-4 py-3"
                            placeholder="Subject"
                        />

                        <textarea
                            name="message"
                            id="message"
                            rows={5}
                            className="w-full border border-gray-300  px-4 py-3"
                            placeholder="Message"
                            required
                        />

                        <button
                            type="submit"
                            className="w-full bg-red-600 text-white py-3  font-semibold hover:bg-red-700 transition-shadow shadow-md"
                        >
                            Send Message
                        </button>
                    </form>
                </section>

                {/* Contact info 3 columns below form */}
                <section className="grid grid-cols-1 md:grid-cols-4 gap-10">
                    {/* Email */}
                    <article className="flex flex-col p-6">
                        <div className="flex items-center space-x-4 mb-4">
                            <div>{contactDetails[0].icon}</div>
                            <h3 className="text-xl font-semibold text-gray-800">{contactDetails[0].title}</h3>
                        </div>
                        <p className="text-gray-900 whitespace-pre-line leading-relaxed">{contactDetails[0].desc}</p>
                    </article>

                    {/* Call */}
                    <article className="flex flex-col p-6">
                        <div className="flex items-center space-x-4 mb-4">
                            <div>{contactDetails[1].icon}</div>
                            <h3 className="text-xl font-semibold text-gray-800">{contactDetails[1].title}</h3>
                        </div>
                        <p className="text-gray-900 whitespace-pre-line leading-relaxed">{contactDetails[1].desc}</p>
                    </article>

                    {/* Location Text */}
                    <article className="flex flex-col p-6">
                        <div className="flex items-center space-x-4 mb-4">
                            <div>{contactDetails[2].icon}</div>
                            <h3 className="text-xl font-semibold text-gray-800">{contactDetails[2].title}</h3>
                        </div>
                        <p className="text-gray-900 whitespace-pre-line leading-relaxed">{contactDetails[2].desc}</p>
                    </article>

                    {/* Location Map */}
                    <article className="p-6">
                        {contactDetails[2].mapEmbed ? (
                            <div className="h-full w-full shadow-md overflow-hidden">
                                {contactDetails[2].mapEmbed}
                            </div>
                        ) : null}
                    </article>
                </section>

            </div>
        </main>
    );
};

export default Contact;
