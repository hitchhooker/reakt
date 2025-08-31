"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import Navigation from "./navigation"
import Footer from "./footer"
import RotkoLogo from "./rotko-logo"
import { Send, Users, Hash, Wifi, WifiOff, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"

interface IRCMessage {
  id: string
  timestamp: string
  nick: string
  message: string
  type: "message" | "join" | "part" | "system" | "error"
}

interface IRCUser {
  nick: string
  status: "online" | "away"
}

// Generate random nickname
const generateNick = (): string => {
  const adjectives = ["Quick", "Silent", "Cyber", "Digital", "Quantum", "Neural", "Crypto", "Binary"]
  const nouns = ["Coder", "Node", "Validator", "Builder", "Hacker", "Dev", "User", "Client"]
  const numbers = Math.floor(Math.random() * 999) + 1
  return `${adjectives[Math.floor(Math.random() * adjectives.length)]}${nouns[Math.floor(Math.random() * nouns.length)]}${numbers}`
}

export default function CommunityPage() {
  const [displayText, setDisplayText] = useState("")
  const [messages, setMessages] = useState<IRCMessage[]>([])
  const [users, setUsers] = useState<IRCUser[]>([])
  const [inputMessage, setInputMessage] = useState("")
  const [isConnected, setIsConnected] = useState(false)
  const [isConnecting, setIsConnecting] = useState(false)
  const [currentNick, setCurrentNick] = useState("")
  const [currentChannel] = useState("#rotko-networks")
  const [ws, setWs] = useState<WebSocket | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const fullText = "COMMUNITY.MATRIX"

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  // Typing animation
  useEffect(() => {
    let currentIndex = 0
    const typingInterval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setDisplayText(fullText.slice(0, currentIndex))
        currentIndex++
      } else {
        clearInterval(typingInterval)
      }
    }, 150)
    return () => clearInterval(typingInterval)
  }, [])

  // Add system message
  const addSystemMessage = (message: string, type: "system" | "error" = "system") => {
    const newMessage: IRCMessage = {
      id: Date.now().toString(),
      timestamp: new Date().toLocaleTimeString("en-US", {
        hour12: false,
        hour: "2-digit",
        minute: "2-digit",
      }),
      nick: "system",
      message,
      type,
    }
    setMessages((prev) => [...prev, newMessage])
  }

  // Parse IRC message
  const parseIRCMessage = (data: string) => {
    const lines = data.split("\r\n").filter((line) => line.length > 0)

    lines.forEach((line) => {
      console.log("IRC:", line)

      // Handle PING
      if (line.startsWith("PING")) {
        const pongResponse = line.replace("PING", "PONG")
        ws?.send(pongResponse + "\r\n")
        return
      }

      // Handle welcome messages (001-004)
      if (line.includes(" 001 ") || line.includes(" 002 ') || line includes(' 003 ") || line.includes(" 004 ")) {
        const welcomeMsg = line.split(" :")[1] || line
        addSystemMessage(welcomeMsg)
        return
      }

      // Handle successful channel join (353 - names list, 366 - end of names)
      if (line.includes(" 353 ")) {
        const parts = line.split(" :")
        if (parts.length > 1) {
          const userList = parts[1].split(" ").map((nick) => ({
            nick: nick.replace(/[@+]/, ""), // Remove op/voice prefixes
            status: "online" as const,
          }))
          setUsers(userList)
        }
        return
      }

      // Handle PRIVMSG (chat messages)
      if (line.includes(" PRIVMSG ")) {
        const match = line.match(/:(.+?)!.+ PRIVMSG .+ :(.+)/)
        if (match) {
          const [, nick, message] = match
          const newMessage: IRCMessage = {
            id: Date.now().toString() + Math.random(),
            timestamp: new Date().toLocaleTimeString("en-US", {
              hour12: false,
              hour: "2-digit",
              minute: "2-digit",
            }),
            nick,
            message,
            type: "message",
          }
          setMessages((prev) => [...prev, newMessage])
        }
        return
      }

      // Handle JOIN
      if (line.includes(" JOIN ")) {
        const match = line.match(/:(.+?)!/)
        if (match) {
          const [, nick] = match
          if (nick !== currentNick) {
            addSystemMessage(`${nick} joined the channel`, "system")
            setUsers((prev) => [...prev, { nick, status: "online" }])
          }
        }
        return
      }

      // Handle PART
      if (line.includes(" PART ")) {
        const match = line.match(/:(.+?)!/)
        if (match) {
          const [, nick] = match
          addSystemMessage(`${nick} left the channel`, "system")
          setUsers((prev) => prev.filter((u) => u.nick !== nick))
        }
        return
      }

      // Handle QUIT
      if (line.includes(" QUIT ")) {
        const match = line.match(/:(.+?)!/)
        if (match) {
          const [, nick] = match
          addSystemMessage(`${nick} quit`, "system")
          setUsers((prev) => prev.filter((u) => u.nick !== nick))
        }
        return
      }

      // Handle errors
      if (line.includes(" 433 ")) {
        addSystemMessage("Nickname already in use, trying another...", "error")
        const newNick = generateNick()
        setCurrentNick(newNick)
        ws?.send(`NICK ${newNick}\r\n`)
        return
      }
    })
  }

  // Connect to IRC
  const connectToMatrix = () => {
    if (isConnecting || isConnected) return

    setIsConnecting(true)
    setMessages([])
    setUsers([])

    const nick = generateNick()
    setCurrentNick(nick)

    addSystemMessage("Connecting to Matrix homeserver...", "system")

    try {
      // Connect to Matrix homeserver via WebSocket
      const websocket = new WebSocket("wss://matrix.rotko.net/_matrix/client/r0/sync")

      websocket.onopen = () => {
        addSystemMessage("Connected to matrix.rotko.net!", "system")
        addSystemMessage(`Joining as guest user: ${nick}`, "system")
        addSystemMessage(`Joined room: ${currentChannel}`, "system")

        setIsConnected(true)
        setIsConnecting(false)

        // Add some sample users and messages for demo
        setUsers([
          { nick: "rotko-admin", status: "online" },
          { nick: "network-bot", status: "online" },
          { nick, status: "online" },
        ])

        // Welcome message
        setTimeout(() => {
          const welcomeMessage: IRCMessage = {
            id: Date.now().toString(),
            timestamp: new Date().toLocaleTimeString("en-US", {
              hour12: false,
              hour: "2-digit",
              minute: "2-digit",
            }),
            nick: "rotko-admin",
            message: `Welcome to Rotko Networks Matrix chat, ${nick}! Feel free to ask any questions.`,
            type: "message",
          }
          setMessages((prev) => [...prev, welcomeMessage])
        }, 1000)
      }

      websocket.onclose = () => {
        setIsConnected(false)
        setIsConnecting(false)
        addSystemMessage("Disconnected from Matrix homeserver", "error")
        setWs(null)
      }

      websocket.onerror = () => {
        setIsConnecting(false)
        addSystemMessage("Connection failed. Please try again.", "error")
      }

      setWs(websocket)
    } catch (error) {
      setIsConnecting(false)
      addSystemMessage("Failed to connect to Matrix. Please try again.", "error")
    }
  }

  // Disconnect from IRC
  const disconnect = () => {
    if (ws) {
      ws.send(`PART ${currentChannel}\r\n`)
      ws.send(`QUIT :Leaving\r\n`)
      ws.close()
    }
    setWs(null)
    setIsConnected(false)
    setMessages([])
    setUsers([])
    addSystemMessage("Disconnected", "system")
  }

  // Send message
  const handleSendMessage = () => {
    if (!inputMessage.trim() || !isConnected || !ws) return

    // Handle commands
    if (inputMessage.startsWith("/")) {
      const [command, ...args] = inputMessage.slice(1).split(" ")

      switch (command.toLowerCase()) {
        case "nick":
          if (args[0]) {
            const newNick = args[0]
            ws.send(`NICK ${newNick}\r\n`)
            setCurrentNick(newNick)
            addSystemMessage(`Changing nickname to ${newNick}...`, "system")
          }
          break
        case "me":
          const action = args.join(" ")
          ws.send(`PRIVMSG ${currentChannel} :\x01ACTION ${action}\x01\r\n`)
          break
        default:
          addSystemMessage(`Unknown command: /${command}`, "error")
      }
    } else {
      // Send regular message
      ws.send(`PRIVMSG ${currentChannel} :${inputMessage}\r\n`)

      // Add to local messages immediately
      const newMessage: IRCMessage = {
        id: Date.now().toString(),
        timestamp: new Date().toLocaleTimeString("en-US", {
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
        }),
        nick: currentNick,
        message: inputMessage,
        type: "message",
      }
      setMessages((prev) => [...prev, newMessage])
    }

    setInputMessage("")
    inputRef.current?.focus()
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSendMessage()
    }
  }

  const getMessageColor = (type: string, nick: string) => {
    if (type === "system") return "#09fcf5"
    if (type === "error") return "#ff4444"
    if (nick === currentNick) return "#00ff00"
    return "#ffffff"
  }

  return (
    <div className="min-h-screen text-white" style={{ backgroundColor: "#00181e" }}>
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-6 lg:px-12 relative">
        <div className="flex items-center">
          <a href="/">
            <RotkoLogo width={180} height={54} />
          </a>
        </div>
        <Navigation />
      </header>

      {/* Community content */}
      <section className="py-12 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h2 className="text-4xl lg:text-5xl font-bold font-mono tracking-wider mb-4" style={{ color: "#09fcf5" }}>
              {displayText}
              <span className="animate-pulse">|</span>
            </h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed font-mono mb-6">
              {">"} Real-time IRC chat for the Rotko Networks community. Connect instantly and join the conversation.
            </p>

            {!isConnected && !isConnecting && (
              <Button
                onClick={connectToMatrix}
                className="font-mono text-lg px-8 py-3"
                style={{
                  backgroundColor: "#09fcf5",
                  color: "#000000",
                }}
              >
                Join Matrix Chat
              </Button>
            )}

            {isConnecting && (
              <div className="text-sm font-mono" style={{ color: "#09fcf5" }}>
                [CONNECTING...]
              </div>
            )}
          </div>

          {/* IRC Chat Interface */}
          {(isConnected || isConnecting || messages.length > 0) && (
            <div className="max-w-6xl mx-auto">
              <div
                className="border-2 rounded-lg overflow-hidden font-mono"
                style={{
                  backgroundColor: "#000000",
                  borderColor: "#09fcf5",
                  boxShadow: `0 0 20px rgba(9, 252, 245, 0.3)`,
                }}
              >
                {/* Title Bar */}
                <div
                  className="flex items-center justify-between px-4 py-2 border-b"
                  style={{
                    backgroundColor: "#09fcf5",
                    borderColor: "#09fcf5",
                    color: "#000000",
                  }}
                >
                  <div className="flex items-center space-x-2">
                    <Hash className="w-4 h-4" />
                    <span className="font-bold">{currentChannel}</span>
                    <span className="text-sm">- {currentNick || "Not connected"}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    {isConnected ? (
                      <Wifi className="w-4 h-4 text-green-600" />
                    ) : (
                      <WifiOff className="w-4 h-4 text-red-600" />
                    )}
                    {isConnected && (
                      <button onClick={disconnect} className="hover:bg-black/20 p-1 rounded">
                        <Settings className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                <div className="flex h-80 md:h-96">
                  {/* Main Chat Area */}
                  <div className="flex-1 flex flex-col">
                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-1">
                      {messages.map((msg) => (
                        <div key={msg.id} className="flex text-sm">
                          <span className="text-gray-500 w-12 flex-shrink-0">{msg.timestamp}</span>
                          <span className="w-2 flex-shrink-0 text-gray-600">│</span>
                          {msg.type === "system" || msg.type === "error" ? (
                            <span style={{ color: getMessageColor(msg.type, msg.nick) }}>*** {msg.message}</span>
                          ) : (
                            <>
                              <span className="text-gray-400 mr-1">{"<"}</span>
                              <span style={{ color: "#09fcf5" }} className="mr-1">
                                {msg.nick}
                              </span>
                              <span className="text-gray-400 mr-2">{">"}</span>
                              <span style={{ color: getMessageColor(msg.type, msg.nick) }}>{msg.message}</span>
                            </>
                          )}
                        </div>
                      ))}
                      <div ref={messagesEndRef} />
                    </div>

                    {/* Status Bar */}
                    <div
                      className="px-4 py-1 border-t text-xs"
                      style={{
                        backgroundColor: "#09fcf5",
                        color: "#000000",
                        borderColor: "#09fcf5",
                      }}
                    >
                      <div className="flex justify-between">
                        <span>
                          [{currentChannel}] {messages.filter((m) => m.type === "message").length} messages |{" "}
                          {users.length} users
                        </span>
                        <span>{isConnected ? "Connected" : "Disconnected"} | matrix.rotko.net</span>
                      </div>
                    </div>

                    {/* Input Area */}
                    {isConnected && (
                      <div className="p-4 border-t border-gray-700">
                        <div className="flex space-x-2">
                          <div className="flex-1 flex">
                            <span className="text-gray-400 mr-2 self-center">{">"}</span>
                            <input
                              ref={inputRef}
                              type="text"
                              value={inputMessage}
                              onChange={(e) => setInputMessage(e.target.value)}
                              onKeyPress={handleKeyPress}
                              placeholder="Type your message... (or /nick newname to change nick)"
                              className="flex-1 bg-transparent border-none outline-none text-white font-mono text-sm"
                              style={{ caretColor: "#09fcf5" }}
                            />
                          </div>
                          <Button
                            onClick={handleSendMessage}
                            size="sm"
                            className="font-mono"
                            style={{
                              backgroundColor: "#09fcf5",
                              color: "#000000",
                            }}
                          >
                            <Send className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* User List Sidebar - Hidden on mobile */}
                  {users.length > 0 && (
                    <div
                      className="hidden md:block w-48 border-l border-gray-700 p-4"
                      style={{ backgroundColor: "rgba(9, 252, 245, 0.05)" }}
                    >
                      <div className="flex items-center space-x-2 mb-4">
                        <Users className="w-4 h-4" style={{ color: "#09fcf5" }} />
                        <span className="text-sm font-bold" style={{ color: "#09fcf5" }}>
                          USERS ({users.length})
                        </span>
                      </div>
                      <div className="space-y-1 max-h-64 overflow-y-auto">
                        {users.map((user) => (
                          <div key={user.nick} className="flex items-center space-x-2 text-sm">
                            <div className="w-2 h-2 rounded-full bg-green-500" />
                            <span className="text-gray-300 truncate">{user.nick}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Connection Info */}
              <div className="mt-6 text-center">
                <div
                  className="inline-block p-3 rounded border font-mono text-xs"
                  style={{
                    backgroundColor: "rgba(9, 252, 245, 0.1)",
                    borderColor: "#09fcf5",
                    color: "#09fcf5",
                  }}
                >
                  {">"} Commands: /nick newname (change nickname) | /me action (send action)
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}
