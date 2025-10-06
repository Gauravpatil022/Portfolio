"use client";
import { useState, useRef, useEffect } from "react";

export default function aws_polly() {

    const [showMenu, setShowMenu] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);
  
    const blogUrl =
      typeof window !== "undefined"
        ? window.location.href
        : "https://yourdomain.com/blog/aws-polly";
  
    // Close dropdown when clicking outside
    useEffect(() => {
      function handleClickOutside(event: MouseEvent) {
        if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
          setShowMenu(false);
        }
      }
      document.addEventListener("mousedown", handleClickOutside);
      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
      };
    }, []);
  
    // Share Handlers
    const handleCopy = () => {
      navigator.clipboard.writeText(blogUrl);
      alert("✅ Link copied to clipboard!");
      setShowMenu(false);
    };
  
    const handleWhatsApp = () => {
      window.open(`https://wa.me/?text=${encodeURIComponent(blogUrl)}`, "_blank");
      setShowMenu(false);
    };
  
    const handleLinkedIn = () => {
      window.open(
        `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(blogUrl)}`,
        "_blank"
      );
      setShowMenu(false);
    };
  
    const handleInstagram = () => {
      alert(
        "📸 Instagram doesn’t support direct web sharing. Paste the copied link in your bio or story!"
      );
      setShowMenu(false);
    };


    return (
      <div className="automation">
{/* --- Blog Meta Info Bar --- */}
<div className="blog-meta">
        <div className="meta-left">
          <span className="date">📅 Uploaded on: Sep 9, 2025</span>
          <span className="dot">·</span>
          <span className="reading-time">⏱️ 10 min read</span>
        </div>

        <div className="meta-right" ref={menuRef}>
          <button className="menu-btn" onClick={() => setShowMenu(!showMenu)}>
            ⋮
          </button>
          {showMenu && (
            <div className="menu-dropdown">
              <button onClick={handleCopy}>Copy Link</button>
              <button onClick={handleWhatsApp}>Share on WhatsApp</button>
              <button onClick={handleLinkedIn}>Share on LinkedIn</button>
              <button onClick={handleInstagram}>Share on Instagram</button>
            </div>
          )}
        </div>
      </div>

        <div className="automation_title">
           Automate PDF Downloads Using Playwright In Python
        </div>

        <div className="automation_content">
           In the era of automation, manual data collection tasks like downloading PDFs from websites can be streamlined using tools like Playwright. Playwright, a robust framework for web automation, allows developers to interact with web pages and automate repetitive tasks efficiently. In this blog, we will explore how to use Playwright in Python to automate the process of downloading PDFs from websites by fetching links from an Excel file.
        </div>

        <div className="automation_heading">
        Why Use Playwright?
        </div>

        <div className="automation_content">
            Playwright stands out among web automation tools due to its:
            <div className="automation_content">
            <ul>
                <li><strong>Cross-browser compatibility:</strong> Supports major browsers like Chromium, Firefox, and WebKit.</li>
                <li><strong>Robustness:</strong> Built-in features like automatic waiting and network interception make it reliable.</li>
                <li><strong>Ease of use:</strong> Simple API and Python bindings make it a great choice for Python developers.</li>
            </ul>
            </div>
        </div>

        <div className="automation_heading">
            The Use Case
        </div>

        <div className="automation_content">
           Imagine a scenario where you need to download specific PDFs from various websites listed in an Excel file. Each row in the file contains a link to a website and metadata like folder names to store the downloaded PDFs. Automating this task can save hours of manual effort.
        </div>

        <div className="automation_heading">
            Prerequisites
        </div>

        <div className="automation_content">
            To get started, ensure the following are installed:

            <div className="highlighted-line">
                Python 3.7+  
                Playwright  
                Pandas (for Excel handling)  
                Requests (for downloading PDFs)
            </div>

            You can install the necessary packages using pip:pip install playwright pandas requests
            Set up Playwright by running:

            <div className="highlighted-line">
              playwright install
            </div>

        </div>
        

        <div className="automation_heading">
            The Script Workflow 
            
        </div>
        <div className="automation_content">
            <ul>
                <li><strong>Load the Excel File</strong> </li>
                <li><strong>Navigate to URLs</strong> </li>
                <li><strong>Search for PDF Links</strong> </li>
                <li><strong>Download and Save PDF</strong> </li>
            </ul>
            </div>

        <div className="automation_heading">
        Implementation
        </div>

        <div className="code-block">
            <pre>
            {`
            import os
            import pandas as pd
            from playwright.sync_api import sync_playwright
            import requests
            from urllib.parse import urljoin
            import logging
            # Set up logging
            logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')
            logger = logging.getLogger(__name__)
            # Load the Excel file
            excel_file = "data.xlsx"  # Replace with your file path
            df = pd.read_excel(excel_file, sheet_name="Sheet1")

            # Filter rows with necessary data
            df_filtered = df[df['Website_Link'].notna() & df['Folder_Name'].notna()]
            if df_filtered.empty:
                logger.warning("No valid data found in the Excel file.")
            else:
                logger.info(f"Processing {len(df_filtered)} rows from the Excel file.")

            # Start Playwright
            with sync_playwright() as p:
                browser = p.chromium.launch(headless=True)
                page = browser.new_page()
                for _, row in df_filtered.iterrows():
                    url = row['Website_Link']
                    folder_name = row['Folder_Name']

                    # Create a folder for downloads
                    download_dir = os.path.join("downloads", folder_name)
                    os.makedirs(download_dir, exist_ok=True)
                    try:
                        logger.info(f"Navigating to {url}...")
                        page.goto(url, timeout=120000)
                        page.wait_for_load_state('networkidle', timeout=120000)
                        # Find all PDF links on the page
                        pdf_links = page.locator('a[href$=".pdf"]')
                        if pdf_links.count() == 0:
                            logger.warning(f"No PDF links found on the page: {url}")
                        else:
                            for i in range(pdf_links.count()):
                                pdf_url = pdf_links.nth(i).get_attribute('href')
                                if pdf_url:
                                    full_pdf_url = urljoin(url, pdf_url)
                                    pdf_name = os.path.basename(full_pdf_url)

                                    # Download the PDF
                                    logger.info(f"Downloading {pdf_name} from {full_pdf_url}...")
                                    response = requests.get(full_pdf_url)
                                    if response.status_code == 200:
                                        file_path = os.path.join(download_dir, pdf_name)
                                        with open(file_path, 'wb') as f:
                                            f.write(response.content)
                                            logger.info(f"Downloaded successfully: {file_path}")
                                    else:
                                        logger.error(f"Failed to download {pdf_name}. Status code: {response.status_code}")
                    except Exception as e:
                        logger.error(f"Error processing {url}: {e}")
                browser.close()
            `}
            </pre>
        </div>

        <div className="automation_heading">
        Step by step output results:
        </div>

        <div className="automation_content">
        This are images followed by its instructions
        </div>

        <div>
          <img
            className="automation_image"
            src="/blog1.jpg"
          >
          </img>
        </div>

        <div className="automation_content">
            This is the main.py script that organizes and manages the execution of Python scripts for various companies, categorized by country. Each country's section in the script references and integrates the specific Python files related to companies operating within that country, ensuring structured and efficient execution of all company-specific functionalities.
        </div>
 

        <div>
          <img
            className="automation_image"
            src="/blog1.jpg"
          >
          </img>
        </div>

        <div className="automation_content">
             The settings.json file serves as the centralized configuration hub for all company-specific scripts across different countries. It stores essential settings such as API keys, file paths, environment variables, and other parameters needed by each script to function properly. This approach promotes consistency and easy management of configurations across multiple scripts. 
        </div>

        <div>
          <img
            className="automation_image"
            src="/blog1.jpg"
          >
          </img>
        </div>

        <div className="automation_content">
        The script is designed to generate a structured folder system where each folder represents either a ferry line or a port name. Inside each folder, the corresponding timetable PDFs are stored. This ensures organized access to schedules, making it easy to locate and reference specific ferry or port timetables.
        </div>
        <div>
          <img
            className="automation_image"
            src="/blog1.jpg"
          >
          </img>
        </div>

        <div className="automation_content">
        Example of a Ferry Company Website for Timetable PDF Downloads Our script automates downloading timetable PDFs from ferry company websites, covering multiple routes and ports. It navigates the schedule sections of these sites, identifies available PDFs, and downloads them efficiently
        </div>

        <div className="automation_heading">
            Explanation of the Script
            
        </div>

        <div className="automation_content">
            <ul>
                <li><strong>Read and Filter Excel Data: </strong>The script uses Pandas to read the Excel file and filter rows with valid website links and folder names. </li>
                <li><strong>Navigate to URLs: </strong> Playwright navigates to each URL and waits for the page to load.</li>
                <li><strong>Find and Download PDFs:</strong> All links ending with .pdf are located, and each PDF is downloaded using the requests library. The PDFs are saved into folders named after the Folder_Name column in the Excel file.</li>
                <li><strong>Error Handling:</strong>The script logs errors for any failed downloads or missing data. </li>
            </ul>
            </div>

        <div className="automation_heading">
        Benefits of This Approach
        
        </div>
        <div className="automation_content">
        <ul>
                <li><strong>Efficiency:</strong> Automates repetitive tasks, saving time and effort.</li>
                <li><strong>Scalability:</strong> Can handle multiple websites and large datasets from Excel.</li>
                <li><strong>Flexibility:</strong> Easy to customize for specific requirements, such as filtering PDFs based on keywords.</li>
                
            </ul>
            </div>

        <div className="automation_heading">
        Tips for Enhancing the Script
        
        </div>

        <div className="automation_content">
        <ul>
                <li><strong>Dynamic Filters: </strong> Add functionality to search for specific text in PDF links.</li>
                <li><strong>Error Logging:</strong> Store errors in a separate file for better debugging.</li>
                <li><strong>Headed Mode:</strong> Use headless=False during debugging to view browser actions.</li>
                
            </ul>
            </div>


        <div className="automation_heading">
        Conclusion
        </div>

        <div className="automation_content">
        Automating PDF downloads using Playwright and Python is a powerful way to streamline workflows involving web data extraction. By leveraging Excel for input data, the solution becomes dynamic and adaptable for various use cases. Playwright’s robust capabilities combined with Python’s versatility make this a go-to solution for automation enthusiasts and developers alike .With the provided script as a starting point, you can build your custom automation solutions tailored to your specific needs.
        </div>


      </div>
    );
  }
  