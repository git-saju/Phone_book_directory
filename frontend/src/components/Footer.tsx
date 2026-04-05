const Footer = () => {
    return (
        <footer className="bg-gray-800 text-white py-8">
            <div className="container mx-auto text-center">
                <p>&copy; 2024 Contact Manager. All rights reserved.</p>
                <p>
                    Follow us on{' '}
                    <a href="#" className="text-blue-400 hover:text-blue-300">
                        Facebook
                    </a>
                    ,{' '}
                    <a href="#" className="text-blue-400 hover:text-blue-300">
                        Twitter
                    </a>
                    , and{' '}
                    <a href="#" className="text-blue-400 hover:text-blue-300">
                        Instagram
                    </a>
                    .
                </p>
            </div>
        </footer>
    );
};

export default Footer;
