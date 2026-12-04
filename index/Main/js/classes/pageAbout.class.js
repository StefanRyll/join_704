class About extends Page {
  helpContent() {
    return /*html*/ `
            <div class="help-content">
                <div class="left-arrow">
                    <button onclick="backToPage()" class="left-arrow-btn">
                        <img src="./IMG/arrow-left-line.png" alt="Go back">
                    </button>
                </div>

                <h1 class="help-headline">Help</h1>
                <p>
                    Welcome to the help page for <span class="text-lightblue">Join</span>,
                    your guide to using our kanban project management tool.
                    Here, we'll provide an overview of what Join is,
                    how it can benefit you, and how to use it.
                </p>

                <h2>What is Join?</h2>
                <p>
                    <span class="text-lightblue">Join</span> is a kanban-based
                    project management tool originally designed and built
                    by a group of students as part of their web development
                    bootcamp at the Developer Akademie.
                    <br><br>
                    The application was subsequently refactored and improved
                    by Stefan Ryll as part of his personal portfolio.
                    <br><br>
                    Kanban, a Japanese term meaning "billboard", is a highly
                    effective method to visualize work, limit work in progress,
                    and maximize efficiency.
                    <span class="text-lightblue">Join</span> leverages the
                    principles of kanban to help users manage their tasks
                    and projects in an intuitive, visual interface.
                </p>

                <h2>Important Notice</h2>
                <p>
                    <span class="text-lightblue">Join</span> is a shared
                    portfolio demo and is not intended for production use.
                    <br><br>
                    Tasks and contacts are shared across all users and may
                    be viewed, modified or deleted by others.
                    <br><br>
                    <strong>
                        Please do not enter personal, sensitive or
                        confidential information.
                    </strong>
                    <br><br>
                    As this application is an educational project,
                    consistent availability, reliability and accuracy
                    cannot be guaranteed.
                </p>

                <h2>How to use it</h2>
                <p>
                    Here is a step-by-step guide on how to use
                    <span class="text-lightblue">Join</span>:
                </p>

                <ol>
                    <li>
                        <h3>Exploring the Board</h3>
                        <p>
                            When you log in to Join, you'll find a board
                            containing four lists: "To Do", "In Progress",
                            "Await Feedback" and "Done".
                        </p>
                    </li>

                    <li>
                        <h3>Creating Contacts</h3>
                        <p>
                            Go to the "Contacts" section, click on
                            "New contact", and fill in the required
                            information. Once added, these contacts
                            can be assigned to tasks.
                        </p>
                    </li>

                    <li>
                        <h3>Adding Cards</h3>
                        <p>
                            Cards represent individual tasks.
                            Click the "+" button in the appropriate list
                            to create a new card. Fill in the task details,
                            such as the title, description, due date,
                            priority and assignees.
                        </p>
                    </li>

                    <li>
                        <h3>Moving Cards</h3>
                        <p>
                            As a task moves from one stage to another,
                            you can reflect that on the board by dragging
                            and dropping the card from one list to another.
                        </p>
                    </li>

                    <li>
                        <h3>Deleting Cards</h3>
                        <p>
                            Once a task is completed, you can either move
                            it to the "Done" list or delete it.
                            Deleting a card will permanently remove it
                            from the board. Please exercise caution,
                            as this action is irreversible.
                        </p>
                    </li>
                </ol>

                <h2>Contact</h2>
                <p>
                    Have questions or feedback about
                    <span class="text-lightblue">Join</span>?
                    Feel free to contact me at
                    <a class="text-lightblue"
                       href="mailto:mail@stefan-ryll.com">
                        mail@stefan-ryll.com
                    </a>.
                </p>

                <h2>Enjoy using Join!</h2>
            </div>
        `;
  }
  privacyContent() {
    return /*html*/ `
    <div class="privacyContent">
      <button onclick="backToPage()" class="res-left-arrow-btn pl-arrow">
        <img src="./IMG/arrow-left-line.png" alt="Go back">
      </button>

      <h1>Privacy Policy</h1>

      <p>
        This privacy policy explains how personal data is processed
        when using Join in accordance with the General Data Protection
        Regulation (GDPR) and applicable German data protection laws.
      </p>

      <h2>1. Data Controller</h2>

      <address>
        Stefan Ryll<br>
        Johann-Braun-Str. 22<br>
        67551 Worms<br>
        Germany<br><br>
        Email:
        <a href="mailto:mail@stefan-ryll.com">
          mail@stefan-ryll.com
        </a>
      </address>

      <h2>2. Purpose of this Project</h2>

      <p>
        Join is a non-commercial educational and portfolio project
        developed to demonstrate software development skills.
        It is intended exclusively for demonstration, educational
        and testing purposes.
      </p>

      <p>
        Join is not intended for professional or commercial
        project management.
      </p>

      <h2>3. Shared Demonstration Environment</h2>

      <p>
        Join uses a shared database. Registered users and guests
        access the same demonstration environment.
      </p>

      <p>
        Tasks, subtasks and contacts entered into the application
        can be viewed, modified or deleted by other authenticated
        users, including guests.
      </p>

      <p>
        Users must exclusively use fictional test data.
        Real personal data, confidential information, sensitive
        information and personal data belonging to third parties
        must not be entered into tasks or contacts.
      </p>

      <p>
        The shared demonstration database may be reset to its
        original state at any time.
        Permanent storage of application data is not guaranteed.
      </p>

      <h2>4. Personal Data and Legal Basis</h2>

      <p>
        Depending on how the application is used, the following
        personal data may be processed:
      </p>

      <ul>
        <li>Name and email address provided during registration.</li>
        <li>Authentication data and user identifiers.</li>
        <li>Anonymous authentication identifiers for guest access.</li>
        <li>IP addresses and technical connection data.</li>
        <li>Browser and device information.</li>
        <li>Information voluntarily submitted through the application.</li>
      </ul>

      <p>
        Personal data necessary to provide requested account
        and application functionality is processed pursuant to
        Art. 6(1)(b) GDPR, where applicable.
      </p>

      <p>
        Technical data required for the operation, security and
        maintenance of the application is processed pursuant to
        Art. 6(1)(f) GDPR.
      </p>

      <p>
        The legitimate interests include providing a functional
        demonstration environment, preventing misuse and
        maintaining application security and availability.
      </p>

      <h2>5. Hosting</h2>

      <p>
        This website is hosted by STRATO, Germany.
      </p>

      <p>
        When accessing the website, the hosting provider may
        process technical information, including:
      </p>

      <ul>
        <li>IP address.</li>
        <li>Date and time of access.</li>
        <li>Requested resources.</li>
        <li>Browser and operating system information.</li>
        <li>Technical server log data.</li>
      </ul>

      <p>
        This processing serves the legitimate interests of
        ensuring the security, stability and availability
        of the website pursuant to Art. 6(1)(f) GDPR.
      </p>

      <p>
        Further information:
        <a href="https://www.strato.de/datenschutz/"
           target="_blank"
           rel="noopener noreferrer">
          STRATO Privacy Policy
        </a>
      </p>

      <h2>6. Google Firebase</h2>

      <p>
        Join uses Google Firebase services for authentication
        and database functionality.
      </p>

      <h3>Firebase Authentication</h3>

      <p>
        Firebase Authentication is used to provide user
        registration, login, anonymous guest access and
        authentication session management.
      </p>

      <p>
        Authentication-related information, including email
        addresses, user identifiers and technical connection
        data, is processed in connection with these services.
      </p>

      <h3>Cloud Firestore</h3>

      <p>
        Cloud Firestore is used to store and retrieve tasks,
        subtasks and contacts within the shared demonstration
        environment.
      </p>

      <p>
        The Cloud Firestore database is configured to use
        the European multi-region location (eur3).
      </p>

      <p>
        Further information about Google's data processing
        practices is available at:
      </p>

      <ul>
        <li>
          <a href="https://firebase.google.com/support/privacy"
             target="_blank"
             rel="noopener noreferrer">
            Firebase Privacy and Security
          </a>
        </li>

        <li>
          <a href="https://policies.google.com/privacy"
             target="_blank"
             rel="noopener noreferrer">
            Google Privacy Policy
          </a>
        </li>

        <li>
          <a href="https://cloud.google.com/terms/data-processing-addendum"
             target="_blank"
             rel="noopener noreferrer">
            Google Cloud Data Processing Addendum
          </a>
        </li>
      </ul>

      <h2>7. International Data Transfers</h2>

      <p>
        Although the Cloud Firestore database is located in
        a European multi-region, other Firebase services
        may involve the processing of personal data outside
        the European Economic Area (EEA), including the
        United States.
      </p>

      <p>
        International transfers of personal data are subject
        to the requirements of Art. 44 et seq. GDPR.
        Applicable safeguards may include adequacy decisions
        and standard contractual clauses.
      </p>

      <h2>8. Cookies and Browser Storage</h2>

      <p>
        Join uses browser storage technologies, which may
        include local storage, session storage and IndexedDB,
        to provide essential application functionality and
        maintain authentication sessions.
      </p>

      <p>
        Storage and access that are strictly necessary to
        provide functionality explicitly requested by the
        user are based on Section 25(2) No. 2 of the German
        Telecommunications Digital Services Data Protection
        Act (TDDDG).
      </p>

      <h2>9. Analytics</h2>

      <p>
        Google Analytics is not enabled within the Firebase
        project used by Join.
      </p>

      <h2>10. Data Retention and Deletion</h2>

      <p>
        Registered user accounts are retained for as long
        as necessary to provide access to the application.
      </p>

      <p>
        Registered user accounts that have been inactive
        for twelve months will be manually deleted.
      </p>

      <p>
        Users may request the deletion of their account
        and associated personal data at any time by
        contacting the data controller.
      </p>

      <p>
        Tasks, subtasks and contacts remain stored until
        they are manually deleted or the demonstration
        database is reset.
      </p>

      <p>
        No automatic deletion schedule is currently
        implemented for the shared demonstration database.
      </p>

      <p>
        Technical logs and service-related data may be
        retained by the respective service providers
        according to their applicable retention policies
        and legal obligations.
      </p>

      <h2>11. Data Subject Rights</h2>

      <p>
        Under the GDPR, data subjects have the following rights,
        subject to the applicable statutory conditions:
      </p>

      <ul>
        <li>Right of access (Art. 15 GDPR).</li>
        <li>Right to rectification (Art. 16 GDPR).</li>
        <li>Right to erasure (Art. 17 GDPR).</li>
        <li>Right to restriction of processing (Art. 18 GDPR).</li>
        <li>Right to data portability (Art. 20 GDPR).</li>
        <li>Right to object (Art. 21 GDPR).</li>
        <li>Right to withdraw consent, where applicable (Art. 7 GDPR).</li>
        <li>Right to lodge a complaint (Art. 77 GDPR).</li>
      </ul>

      <h2>12. Supervisory Authority</h2>

      <p>
        Users have the right to lodge a complaint with a
        competent data protection supervisory authority.
      </p>

      <p>
        The regional supervisory authority is:
      </p>

      <p>
        Der Landesbeauftragte für den Datenschutz und die
        Informationsfreiheit Rheinland-Pfalz
      </p>

      <p>
        <a href="https://www.datenschutz.rlp.de/"
           target="_blank"
           rel="noopener noreferrer">
          Data Protection Authority of Rhineland-Palatinate
        </a>
      </p>

      <h2>13. Data Security</h2>

      <p>
        Access to the Cloud Firestore database requires
        Firebase authentication, including anonymous
        authentication for guest users.
      </p>

      <p>
        Application data is shared between authenticated
        users and is not separated into private user
        workspaces.
      </p>

      <p>
        Join must therefore not be used to store confidential,
        sensitive or real personal information within tasks
        or contacts.
      </p>

      <h2>14. Contact</h2>

      <p>
        For questions regarding this privacy policy,
        personal data or requests for account deletion,
        please contact:
      </p>

      <p>
        <a href="mailto:mail@stefan-ryll.com">
          mail@stefan-ryll.com
        </a>
      </p>

      <h2>15. Changes to this Privacy Policy</h2>

      <p>
        This privacy policy may be updated to reflect
        changes in the application, its technical
        implementation or applicable legal requirements.
      </p>

      <p>Last updated: 3 December 2026</p>
    </div>
  `;
  }
  legalNoticeContent() {
    return /*html*/ `
    <div class="privacyContent">
      <button onclick="backToPage()" class="res-left-arrow-btn pl-arrow">
        <img src="./IMG/arrow-left-line.png" alt="Go back">
      </button>

      <h1>Legal Notice</h1>

      <h2>Imprint</h2>

      <p>
        Provider information pursuant to Section 5 DDG,
        where applicable.
      </p>

      <address>
        Stefan Ryll<br>
        Johann-Braun-Str. 22<br>
        67551 Worms<br>
        Germany
      </address>

      <h2>Contact</h2>

      <p>
        Email:
        <a href="mailto:mail@stefan-ryll.com">
          mail@stefan-ryll.com
        </a>
      </p>

      <h2>About this Project</h2>

      <p>
        Join is a non-commercial educational and portfolio
        project originally developed as a collaborative
        student project during a web development bootcamp
        at Developer Akademie GmbH.
      </p>

      <p>
        The application has subsequently been maintained,
        refactored and extended to improve its functionality,
        code quality and technical implementation.
      </p>

      <p>
        The project serves to demonstrate software
        development skills and practical experience
        in web application development.
      </p>

      <h2>Purpose of Use</h2>

      <p>
        Join is provided exclusively for educational,
        demonstration and testing purposes.
      </p>

      <p>
        The application is not intended for professional
        or commercial project management.
      </p>

      <h2>Shared Demonstration Environment</h2>

      <p>
        All authenticated users, including guests,
        share the same demonstration database.
      </p>

      <p>
        Tasks, subtasks and contacts may be viewed,
        modified or deleted by other authenticated users.
      </p>

      <p>
        Only fictional test data may be entered.
        Confidential information, sensitive information
        and real personal data must not be stored within
        tasks or contacts.
      </p>

      <p>
        The demonstration database may be reset
        at any time.
      </p>

      <h2>Copyright and Intellectual Property</h2>

      <p>
        Join was originally developed as a collaborative
        student project.
      </p>

      <p>
        The original design was provided by
        Developer Akademie GmbH.
      </p>

      <p>
        All applicable intellectual property rights
        of the original contributors and third-party
        rights holders remain unaffected.
      </p>

      <h2>Availability and Liability</h2>

      <p>
        As an educational portfolio project, Join is
        provided without any guarantee of uninterrupted
        availability, error-free functionality or
        permanent data storage.
      </p>

      <p>
        The application may be modified, temporarily
        suspended or discontinued.
      </p>

      <p>
        Liability is governed by applicable statutory
        provisions.
      </p>

      <p>
        Nothing in this legal notice excludes or restricts
        liability where such exclusion or restriction
        is prohibited by law.
      </p>

      <h2>External Links</h2>

      <p>
        This application may contain links to external
        websites operated by third parties.
      </p>

      <p>
        The respective providers are responsible for
        the content of their websites.
      </p>

      <h2>Privacy</h2>

      <p>
        Information regarding the processing of personal
        data is available in the Privacy Policy of
        this application.
      </p>

      <p>
        Current date: ${new Date().toLocaleDateString("en-GB", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })}
      </p>
    </div>
  `;
  }
}
