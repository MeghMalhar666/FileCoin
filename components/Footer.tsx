import Image from "next/image";

export default function Footer() {
  return (
    <footer className="py-8 md:py-12 border-t" style={{ backgroundColor: '#28587B', color: '#EEEEFF', borderColor: '#2a4c65' }}>
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 md:gap-0">
          <div className="text-center md:text-left">
            <Image
              className="cursor-pointer"
              src="/assets/logos/logo.svg"
              width={150}
              height={150}
              alt="dcipher Network Logo"
            />
          </div>
          <div className="flex space-x-6">
            <a
              href="https://docs.filecoin.io/"
              target="_blank"
              className="hover:opacity-80 transition-colors duration-300 font-funnel-display"
              style={{ color: '#9FB4C7' }}
            >
              Documentation
            </a>
            <a
              href="https://filecoin.io/"
              target="_blank"
              className="hover:opacity-80 transition-colors duration-300 font-funnel-display"
              style={{ color: '#9FB4C7' }}
            >
              Website
            </a>
            <a
              href="https://x.com/FILBuilders"
              target="_blank"
              className="hover:opacity-80 transition-colors duration-300 font-funnel-display"
              style={{ color: '#9FB4C7' }}
            >
              Twitter
            </a>
          </div>
        </div>
        <div className="mt-6 md:mt-8 pt-6 md:pt-8 border-t text-center" style={{ borderColor: '#2a4c65' }}>
          <p className="font-funnel-display" style={{ color: 'rgba(238,238,255,0.7)' }}>
            Built with ❤️ by Germina Labs
          </p>
        </div>
      </div>
    </footer>
  );
}
