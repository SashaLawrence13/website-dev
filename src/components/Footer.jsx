export default function Footer() {
  return (
    <footer>
      <p className="footer-disclosure">
        MedSensei is operated by MEDSENSEI NONPROFIT INC., a registered
        501(c)(3) nonprofit organization. EIN: 39-3476365
      </p>
      <p className="footer-copyright">
        © {new Date().getFullYear()} MEDSENSEI NONPROFIT INC. (doing business
        as MedSensei). All rights reserved.
      </p>
    </footer>
  );
}
