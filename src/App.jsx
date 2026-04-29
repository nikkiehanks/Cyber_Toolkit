import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [target, setTarget] = useState("");
  const [output, setOutput] = useState("Command output will appear here...");
  const [isRunning, setIsRunning] = useState(false);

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
    { name: "Nmap Basic", command: "nmap -F" },
    { name: "Nmap Service Scan", command: "nmap -sV" },
    { name: "Nmap Script Scan", command: "nmap -sC" },
    { name: "Nmap Deep Scan", command: "nmap -A -T4" },
    { name: "Nmap Web Server Script Scan", command:  "sudo nmap -p- -A --script=all -T4" },
    { name: "Nmap Vulnerability Scan", command "sudo nmap -p- -sV -O --script=default,vuln,discovery" },
    { name: "Nmap Full Port Scan", command "sudo nmap -p-" },
    { name: "Shodan", command: "shodan" },
    { name: "John", command: "john" },
    { name: "Hydra", command: "hydra" },
  ];

  return (
    <div className="app">
      <header className="header">
        <h1>Cyber Security Toolkit</h1>
        <p>Recon, OSINT, and workflow automation from Kali Linux.</p>
      </header>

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
	      setOutput("");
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
    </div>
  );
}

export default App;
