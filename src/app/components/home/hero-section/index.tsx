import Image from "next/image"
import Link from "next/link";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
    const socialIcon = [
        {
            img: "/images/icon/facebook-icon.svg",
            href: "https://www.facebook.com/johnlouiecaparoso12",
            icon: "Facebook"
        },
        {
            img: "/images/icon/linkedin-icon.svg",
            href: "https://www.linkedin.com/in/john-louie-caparoso-0a344a256/",
            icon: "LinkedIn"
        },
        {
            img: "/images/icon/github-icon.svg",
            href: "https://github.com/johnlouiecaparoso",
            icon: "GitHub"
        }
    ];

    const gmailComposeUrl =
        "https://mail.google.com/mail/?view=cm&fs=1" +
        "&to=" +
        encodeURIComponent("johnlouiecaparoso@gmail.com") +
        "&su=" +
        encodeURIComponent("Get in touch") +
        "&body=" +
        encodeURIComponent("Hi John Louie,%0D%0A%0D%0A");
    return (
        <section>
            <div className="container">
                <div className="">
                    <div className="w-full h-72">
                        <Image src={"/images/hero-sec/user-cover.png"} alt="banner-img" width={1080} height={267} loading="eager" className="w-full h-full object-cover" />
                    </div>
                    <div className="border-x border-primary/10">
                        <div className="relative flex flex-col xs:flex-row items-center xs:items-start justify-center xs:justify-between max-w-3xl mx-auto gap-10 xs:gap-3 px-4 sm:px-7 pt-22 pb-8 sm:pb-12">
                            <div className="absolute top-0 transform -translate-y-1/2">
                                <Image src={"/images/hero-sec/user-img.jpg"} alt="user-img" width={145} height={145} className="border-4 border-white rounded-full" />
                                <span className="absolute bottom-2.5 right-5 w-4 h-4 bg-green-500 border-2 border-white rounded-full" />
                            </div>
                            <div className="flex flex-col gap-2 sm:gap-3 items-center text-center xs:items-start">
                                <h1>John Louie Caparoso</h1>
                                <p className="text-violet-700 font-normal">Web Developer</p>
                                <div className="flex items-center gap-2">
                                    <Image src={"/images/icon/map-icon.svg"} alt="map-icon" width={20} height={20} />
                                    <p className="text-primary">Magallanes, Agusan Del Norte</p>
                                </div>
                            </div>
                            <div className="flex flex-col md:flex-row items-center gap-4">
                                <div className="flex items-center gap-2">
                                    {socialIcon?.map((value, index) => {
                                        return (
                                            <Link
                                                href={value?.href}
                                                key={index}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="w-fit p-2.5 sm:p-3.5 hover:bg-primary/5 border border-primary/10 rounded-full"
                                            >
                                                <Image src={value?.img} alt={value?.icon} width={18} height={18} className="w-[18px] h-[18px]" />
                                            </Link>
                                        )
                                    })}
                                </div>
                                <Button asChild className="h-auto rounded-full p-0.5!">
                                    <Link
                                        href={gmailComposeUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-block p-0.5 rounded-full bg-[linear-gradient(96.09deg,_#9282F8_12.17%,_#F3CA4D_90.71%)]"
                                    >
                                        <span className="flex items-center gap-3 bg-primary hover:bg-[linear-gradient(96.09deg,_#9282F8_12.17%,_#F3CA4D_90.71%)] py-2.5 px-5 rounded-full">
                                            <span className="relative w-4 h-4">
                                                <Image
                                                    src="/images/icon/spark-icon.svg"
                                                    alt="spark-icon"
                                                    fill
                                                    style={{ objectFit: 'contain' }}
                                                />
                                            </span>
                                            <span className="text-sm sm:text-base font-semibold text-white">Get in touch</span>
                                        </span>
                                    </Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default HeroSection

