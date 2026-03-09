export default function Footer() {
  return (
    <footer className="bg-blue-900 text-white mt-16">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-4 gap-8">

        {/* Portal Info */}
        <div>
          <h3 className="text-xl font-semibold mb-4">
            Public Grievance Portal
          </h3>

          <p className="text-sm text-blue-100 leading-relaxed">
            A digital platform that enables citizens to report public
            service issues and track complaint resolution across
            government departments efficiently.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-semibold mb-4">
            Quick Links
          </h4>

          <ul className="space-y-2 text-sm text-blue-100">

            <li>Home</li>
            <li>Submit Complaint</li>
            <li>Track Complaint</li>
            <li>Departments</li>
            <li>Login</li>

          </ul>
        </div>

        {/* Departments */}
        <div>
          <h4 className="font-semibold mb-4">
            Departments
          </h4>

          <ul className="space-y-2 text-sm text-blue-100">

            <li>Municipal Administration</li>
            <li>Water Supply Board</li>
            <li>Electricity Board</li>
            <li>Transport Department</li>
            <li>Public Works Department</li>

          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-semibold mb-4">
            Contact
          </h4>

          <p className="text-sm text-blue-100 mb-2">
            Department of Public Administration
          </p>

          <p className="text-sm text-blue-100">
            Email: support@grievance.gov
          </p>

          <p className="text-sm text-blue-100">
            Phone: +91 1800 123 456
          </p>

        </div>

      </div>

      {/* Bottom Bar */}
      <div className="bg-blue-950 text-center py-4 text-sm text-blue-200">
        © 2026 Civic Complaint Reporting System • All Rights Reserved
      </div>

    </footer>
  );
}