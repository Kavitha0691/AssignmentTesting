import React from 'react';
import { FooterProps } from '@/utils/types';

const Footer = ({ developer = 'Kavi', version = '1.0.0' }: FooterProps) => {
  return (
    <footer
      className="w-full py-6 mt-auto  text-center bg-gray-100 text-gray-700"
      role="contentinfo"
      data-testid="footer"
    >
      <p>
        &copy; {new Date().getFullYear()} {developer} | Version {version}
      </p>
    </footer>
  );
};

export default Footer;
