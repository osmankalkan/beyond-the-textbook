/**
 * Pure analytical model for Kurose & Ross (8th Ed., 2021)
 * Section 2.7: Socket Programming: Creating Network Applications
 * (printed pp. 152–164, PDF pp. 163–175; Figures 2.27–2.29;
 * Review Questions R26–R27; Problems P28–P29).
 *
 * Zero DOM dependencies. Pure ES module.
 */

export const UDP_TRACE_STEPS = [
  {
    index: 0,
    title: { tr: '1. Sunucu Başlatılır & Port 12000 Bağlanır', en: '1. Server Starts & Binds Port 12000' },
    code: 'serverSocket = socket(AF_INET, SOCK_DGRAM)\nserverSocket.bind(("", 12000))',
    detail: {
      tr: 'UDPServer.py AF_INET (IPv4) + SOCK_DGRAM (UDP) soketi oluşturur ve 12000 portunu bağlar. Sunucu istemciden önce çalışmalıdır (R27).',
      en: 'UDPServer.py creates an AF_INET (IPv4) + SOCK_DGRAM (UDP) socket and binds port 12000. Server must listen before the client sends (R27).'
    }
  },
  {
    index: 1,
    title: { tr: '2. İstemci Soket Açar & sendto() ile Adres Ekler', en: '2. Client Creates Socket & Attaches Address via sendto()' },
    code: 'clientSocket = socket(AF_INET, SOCK_DGRAM)\nclientSocket.sendto(message.encode(), (serverName, 12000))',
    detail: {
      tr: 'El sıkışma (connect) yoktur! İstemci kaynak portunu OS seçer; sendto() ise hedef IP + port 12000 bilgisini doğrudan datagrama yapıştırır.',
      en: 'No handshake! The OS assigns an ephemeral source port; sendto() attaches (serverName, 12000) directly to the UDP datagram.'
    }
  },
  {
    index: 2,
    title: { tr: '3. Sunucu recvfrom() ile Mesaj + clientAddress Alır', en: '3. Server Receives Message & clientAddress via recvfrom()' },
    code: 'message, clientAddress = serverSocket.recvfrom(2048)\nmodifiedMessage = message.decode().upper()',
    detail: {
      tr: 'UDP sunucusu aynı tek soket üzerinden mesajı ve göndericinin dönüş adresini (clientAddress = IP, port) alır, metni büyük harfe çevirir.',
      en: 'The single UDP server socket reads both the payload and sender return tuple (clientAddress = IP, port), then uppercases the text.'
    }
  },
  {
    index: 3,
    title: { tr: '4. Sunucu Yanıtı clientAddress’e Yollar & İstemci Kapatır', en: '4. Server Replies to clientAddress & Client Closes' },
    code: 'serverSocket.sendto(modifiedMessage.encode(), clientAddress)\nclientSocket.close()',
    detail: {
      tr: 'Sunucu yanıt paketine clientAddress ekler ve tek soketiyle sıradaki herhangi bir istemciyi beklemeye döner.',
      en: 'Server sends reply to clientAddress via the exact same socket and stays ready for any other client.'
    }
  }
];

export const TCP_TRACE_STEPS = [
  {
    index: 0,
    title: { tr: '1. Karşılama Soketi (Welcoming Socket) & listen(1)', en: '1. Welcoming Socket & listen(1)' },
    code: 'serverSocket = socket(AF_INET, SOCK_STREAM)\nserverSocket.bind(("", 12000))\nserverSocket.listen(1)',
    detail: {
      tr: 'TCPServer.py SOCK_STREAM ile karşılama kapısını (serverSocket) kurar ve kapı çalınmasını (listen) bekler. Sunucu istemciden önce çalışmalıdır (R27).',
      en: 'TCPServer.py sets up the welcoming door (serverSocket) via SOCK_STREAM and waits via listen(1). Server must start before client connect() (R27).'
    }
  },
  {
    index: 1,
    title: { tr: '2. İstemci connect() ile 3 Yollu El Sıkışma Başlatır', en: '2. Client Initiates 3-Way Handshake via connect()' },
    code: 'clientSocket = socket(AF_INET, SOCK_STREAM)\nclientSocket.connect((serverName, 12000))',
    detail: {
      tr: 'connect() alt katmanda TCP 3 yollu el sıkışmasını (SYN/SYN-ACK/ACK) yürütür. Sunucu kapalıysa istemci hata alır (P28a).',
      en: 'connect() triggers the TCP 3-way handshake underneath. If TCPServer is not running yet, TCPClient raises ConnectionRefused (P28a).'
    }
  },
  {
    index: 2,
    title: { tr: '3. accept() Bu İstemciye Özel connectionSocket Üretir', en: '3. accept() Spawns Dedicated connectionSocket' },
    code: 'connectionSocket, addr = serverSocket.accept()\nsentence = connectionSocket.recv(1024).decode()',
    detail: {
      tr: 'Sunucu artık İKİ sokete sahiptir (Şekil 2.28): yeni müşterileri karşılayan serverSocket ve bu istemciyle sıralı bayt borusu kuran connectionSocket!',
      en: 'Server now holds TWO sockets (Fig. 2.28): welcoming serverSocket plus connectionSocket dedicated to this client’s reliable byte pipe!'
    }
  },
  {
    index: 3,
    title: { tr: '4. Adres Eklemeden send() & connectionSocket.close()', en: '4. send() Without Address & Close connectionSocket' },
    code: 'connectionSocket.send(sentence.upper().encode())\nconnectionSocket.close()',
    detail: {
      tr: 'TCP borusu zaten kurulu olduğu için send() adres almaz. İş bitince yalnız connectionSocket kapanır; serverSocket sıradaki istemciler için açık kalır.',
      en: 'Because the TCP pipe is bound, send() needs no destination argument. Only connectionSocket closes; welcoming serverSocket stays open.'
    }
  }
];

/**
 * Compute server socket count for n simultaneous clients (Review Question R26).
 */
export function evaluateServerSockets({ protocol = 'TCP', concurrentClients = 1 } = {}) {
  const n = Math.max(0, Math.round(Number(concurrentClients)));
  if (!Number.isFinite(n)) throw new RangeError('Invalid concurrentClients');

  const isTcp = String(protocol).toUpperCase() === 'TCP';
  return {
    protocol: isTcp ? 'TCP' : 'UDP',
    concurrentClients: n,
    welcomingSockets: isTcp ? 1 : 0,
    connectionSockets: isTcp ? n : 0,
    totalServerSockets: isTcp ? 1 + n : 1
  };
}

/**
 * Simulate Kurose & Ross UDP/TCP uppercase server & Problem P28/P29 behavior.
 */
export function simulateSocketEcho({
  protocol = 'TCP',
  message = 'hello socket world',
  serverRunning = true,
  clientPort = 12000,
  serverPort = 12000,
  customClientBindPort = null
} = {}) {
  const isTcp = String(protocol).toUpperCase() === 'TCP';
  const portsMatch = Number(clientPort) === Number(serverPort);

  if (!serverRunning) {
    return {
      ok: false,
      output: '',
      sourcePort: customClientBindPort ?? 54321,
      status: isTcp
        ? { tr: 'HATA: ConnectionRefusedError — TCPClient önce çalışamaz (P28a)!', en: 'ERROR: ConnectionRefusedError—TCPClient cannot connect before TCPServer (P28a)!' }
        : { tr: 'YANIT YOK: UDPClient datagramı atar (hata vermez) ama sunucu kapalı olduğu için recvfrom() bekler (P28b).', en: 'NO REPLY: UDPClient sends datagram without handshake error, then blocks in recvfrom() (P28b).' }
    };
  }

  if (!portsMatch) {
    return {
      ok: false,
      output: '',
      sourcePort: customClientBindPort ?? 54321,
      status: {
        tr: `PORT UYUŞMAZLIĞI (P28c): İstemci ${clientPort} portuna gönderdi; sunucu ${serverPort} dinliyor — iletişim kurulamaz!`,
        en: `PORT MISMATCH (P28c): Client targeted port ${clientPort}, server listens on ${serverPort}—no delivery!`
      }
    };
  }

  return {
    ok: true,
    output: String(message ?? '').toUpperCase(),
    sourcePort: customClientBindPort ?? 54321,
    status: customClientBindPort
      ? {
          tr: `BAŞARILI (P29): İstemci kaynak portu ${customClientBindPort} bağlandı; UDPServer.py değişmeden clientAddress ile yanıtladı!`,
          en: `SUCCESS (P29): Client bound source port ${customClientBindPort}; UDPServer.py replies via clientAddress with zero server code change!`
        }
      : {
          tr: `BAŞARILI: ${isTcp ? 'TCP SOCK_STREAM' : 'UDP SOCK_DGRAM'} üzerinden büyük harf yanıtı alındı.`,
          en: `SUCCESS: Uppercase reply received over ${isTcp ? 'TCP SOCK_STREAM' : 'UDP SOCK_DGRAM'}.`
        }
  };
}
