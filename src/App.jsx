import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [activeModule, setActiveModule] = useState("recon");
  const [target, setTarget] = useState("");
  const [output, setOutput] = useState("Command output will appear here...");
  const [isRunning, setIsRunning] = useState(false);
  const [johnHashFile, setJohnHashFile] = useState("");
  const [johnWordlist, setJohnWordlist] = useState("/usr/share/wordlists/rockyou.txt");

  useEffect(() => {
    window.api.onOutput((data) => {
      setOutput((prev) => prev + data);
    });

    window.api.onComplete(() => {
      setIsRunning(false);
    });
  }, {});

  const tools = [
    { name: "Ping", command: "ping -c 4" },
    { name: "Whois", command: "whois" },
    { name: "Dig", command: "dig" },
    { name: "Nmap Fast Scan", command: "nmap -F" },
    { name: "Nmap Service Scan", command: "sudo -n nmap -sV" },
    { name: "Nmap Default Script Scan", command: "sudo -n nmap -sC" },
    { name: "Nmap Deep Scan", command: "sudo -n nmap -A -T4" },
    { name: "Nmap Web Script Scan", command:  "sudo -n nmap -p- -A -T4 --script=http-enum,http-title,http-headers" },
    { name: "Nmap Vulnerability Scan", command: "sudo -n nmap -p- -sV -O --script=default,vuln,discovery" },
    { name: "Nmap Full Port Scan", command: "sudo -n nmap -p-" },
  ];

  return (
    <div className="app">
   
     <div className="modules">
       <button onClick={() => setActiveModule("recon")}>Recon</button>
       <button onClick={() => setActiveModule("osint")}>OSINT</button>
       <button onClick={() => setActiveModule("cracking")}>Cracking</button>
       <button onClick={() => setActiveModule("cred")}>Credential Testing</button>
       <button onClick={() => setActiveModule("exploit")}>Exploit Research</button>
     </div>
     
     <header className="header">
       <h1>
	 {activeModule === "recon" && "Recon Module"}
	 {activeModule === "osint" && "OSINT Module"}
	 {activeModule === "cracking" && "Hash Cracking Module"}
	 {activeModule === "cred" && "Credential Testing Module"}
	 {activeModule === "exploit" && "Exploit Research Module"}
       </h1>
       <p>
	 {activeModule === "recon" && "Recon and scanning workflow automation"}
	 {activeModule === "osint" && "OSINT and external exposure checks"}
	 {activeModule === "cracking" && "Hash analysis and password cracking workflows"}
	 {activeModule === "cred" && "Cretential testing workflows"}
	 {activeModule === "exploit" && "Exploit research and Metasploit helper workflows"}
       </p>
     </header>

     {activeModule === "recon" && (
       <>

       <section className="target-card">
        <label>Target IP / Domain</label>
        <input
          value={target}
          onChange={(e) => setTarget(e.target.value)}
          placeholder="example.com or 10.10.10.5"
        />
      </section>

      <section className="tool-grid">
        {tools.map((tool) => (
          <button
            key={tool.name}
            onClick={() => {
	      if (!target) {
		setOutput("Please enter a target first.");
		return;
	      }
	      
	      const cmd = `${tool.command} ${target}`;
	      setOutput(`Running: ${cmd}\n\n`);
	      setIsRunning(true);

	      window.api.runCommand(cmd);
	    }}
          >
            {tool.name}
          </button>
        ))}
      </section>

      <section className="output-card">
        <div className="output-header">
          <h2>Output</h2>
	 
	  {isRunning && (
	    <button onClick={() => window.api.stopCommand()}>
	     Stop
	    </button>
	  )}

          <button onClick={() => navigator.clipboard.writeText(output)}>
            Copy
          </button>
        </div>
        <pre>{output}</pre>
      </section>
    </>
   )}
 
   {activeModule === "osint" && (
     <>
       <section className="target-card">
	 <label>Search Query</label>
	 <input
	   value={target}
	   onChange={(e) => setTarget(e.target.value)}
	   placeholder="apache, nginx, port:22, org:google"
	 />
       </section>

       <section className="tool-grid">
	 <button
	   onClick={() => {
	     if (!target) {
	       setOutput("Please enter a search query.");
	       return;
	     }

	     const cmd = `shodan host ${target}`;
	     setOutput(`Running: ${cmd}\n\n`);
	     setIsRunning(true);

	     window.api.runCommand(cmd);
	   }}
	  >
	    Run Shodan Search
	  </button>
	 </section>

	 <section className="output-card">
	   <div className="output-header">
	     <h2>Output</h2>

	     {isRunning && (
	       <button onClick={() => window.api.stopCommand()}>
		 Stop
	       </button>
	     )}

	     <button onClick={() => navigator.clipboard.writeText(output)}>
	       Copy
	     </button>
	    </div>

	    <pre>{output}</pre>
	   </section>
	 </>
       )} 

   {activeModule === "cred" && (
     <>
       <section className="target-card">
         <label>Target IP / Domain</label>
         <input
           value={target}
           onChange={(e) => setTarget(e.target.value)}
           placeholder="10.10.10.5"
         />
       </section>

       <section className="target-card">
         <label>Hydra Username</label>
         <input
           id="hydra-user"
           placeholder="admin"
         />
       </section>

       <section className="target-card">
         <label>Password List Path</label>
         <input
           id="hydra-passlist"
           placeholder="/usr/share/wordlists/rockyou.txt"
         />
       </section>

       <section className="target-card">
         <label>Protocol</label>
         <input
           id="hydra-protocol"
           placeholder="ssh"
         />
       </section>

       <section className="tool-grid">
         <button
           onClick={() => {
             const user = document.getElementById("hydra-user").value;
             const passlist = document.getElementById("hydra-passlist").value;
             const protocol = document.getElementById("hydra-protocol").value;

             if (!target || !user || !passlist || !protocol) {
               setOutput("Please fill in target, username, password list, and protocol.");
               return;
             }

             const cmd = `hydra -l ${user} -P ${passlist} ${protocol}://${target}`;
             setOutput(`Running: ${cmd}\n\n`);
             setIsRunning(true);

             window.api.runCommand(cmd);
           }}
         >
           Run Hydra
         </button>
       </section>

       <section className="output-card">
         <div className="output-header">
           <h2>Output</h2>

           {isRunning && (
             <button onClick={() => window.api.stopCommand()}>
               Stop
             </button>
           )}

           <button onClick={() => navigator.clipboard.writeText(output)}>
             Copy
           </button>
         </div>

         <pre>{output}</pre>
       </section>
     </>
   )}

   {activeModule === "cracking" && (
     <>
       <section className="target-card">
         <label>Hash File Path</label>
         <input
           value={johnHashFile}
           onChange={(e) => setJohnHashFile(e.target.value)}
           placeholder="/home/kali/hashes.txt"
         />
       </section>

       <section className="target-card">
         <label>Wordlist (optional)</label>
         <input
           value={johnWordlist}
           onChange={(e) => setJohnWordlist(e.target.value)}
           placeholder="/usr/share/wordlists/rockyou.txt"
         />
       </section>

       <section className="tool-grid">
         <button
           onClick={() => {
             if (!johnHashFile) {
               setOutput("Please enter a hash file path.");
               return;
             }

             const cmd = `john --wordlist=${johnWordlist} ${johnHashFile}`;

             setOutput(`Running: ${cmd}\n\n`);
             setIsRunning(true);

             window.api.runCommand(cmd);
           }}
         >
           Run John
         </button>

         <button
           onClick={() => {
             if (!johnHashFile) {
               setOutput("Please enter a hash file path.");
               return;
             }

             const cmd = `john --show ${johnHashFile}`;

             setOutput(`Running: ${cmd}\n\n`);
             setIsRunning(true);

             window.api.runCommand(cmd);
           }}
         >
           Show Cracked Passwords
         </button>
       </section>

       <section className="output-card">
         <div className="output-header">
           <h2>Output</h2>

           {isRunning && (
             <button onClick={() => window.api.stopCommand()}>
               Stop
             </button>
           )}

           <button onClick={() => navigator.clipboard.writeText(output)}>
             Copy
           </button>
         </div>

         <pre>{output}</pre>
       </section>
     </>
   )}

   {activeModule === "exploit" && (
     <>
       <section className="target-card">
	 <label>Search Term or URL</label>
	 <input
	   value={target}
	   onChange={(e) => setTarget(e.target.value)}
	   placeholder="apache 2.4 or http://10.10.10.5"
	 />
        </section>

        <section className="tool-grid">
	   <button
	     onClick={() => {
	       if (!target) {
		 setOutput("Please enter a search term.");
		 return;
	       }

	     const cmd = `searchsploit ${target}`;
	     setOutput(`Running: ${cmd}\n\n`);
	     setIsRunning(true);

	     window.api.runCommand(cmd);
           }}
          >
           Search Exploit-DB
         </button>

         <button
           onClick={() => {
             if (!target) {
               setOutput("Please enter a URL (http://target).");
               return;
             }

             const cmd = `nuclei -u ${target}`;
             setOutput(`Running: ${cmd}\n\n`);
             setIsRunning(true);

             window.api.runCommand(cmd);
           }}
          >
           Run Nuclei Scan
         </button>
       </section>

       <section className="output-card">
         <div className="output-header">
           <h2>Output</h2>

           {isRunning && (
             <button onClick={() => window.api.stopCommand()}>
               Stop
             </button>
           )}

           <button onClick={() => navigator.clipboard.writeText(output)}>
             Copy
           </button>
         </div>

         <pre>{output}</pre>
       </section>
     </>
   )}

   </div>
  );
}

export default App;
