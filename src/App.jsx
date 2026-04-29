import { useState } from "react";
import "./App.css";

function App() {
  const [target, setTarget] = useState("");
  const [output, setOutput] = useState("Command output will appear here...");

  const tools = [
    { name: "Ping", command: "ping -c 4" },
    { name: "Whois", command: "whois" },
    { name: "Dig", command: "dig" },
    { name: "Nmap Basic", command: "nmap" },
    { name: "Shodan", command: "shodan" },
    { name: "John", command: "john" },
    { name: "Hydra", command: "hydra" },
  ];

  return (
    <div className="app">
      <header className="header">
        <h1>CTF Automation Toolkit</h1>
        <p>Recon, OSINT, and CTF workflow automation from Kali Linux.</p>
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
            onClick={async () => {
	      if (!target) {
		setOutput("Please enter a target first.");
		return;
	      }
	      
	      const cmd = `${tool.command} ${target}`;
	      setOutput("Running...");

	      try {
		const result = await window.api.runCommand(cmd);
		setOutput(result);
	      } catch (err) {
		setOutput("Error running command.");
	      }
	    }}
          >
            {tool.name}
          </button>
        ))}
      </section>

      <section className="output-card">
        <div className="output-header">
          <h2>Output</h2>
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
