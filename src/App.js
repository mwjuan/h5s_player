import { useEffect, useState } from "react"
import { Input, Modal } from "antd"
import Layout from "./pages/layout"
import axios from "axios"

function App() {
  const paramStyle = { display: 'flex', alignItems: 'center', marginRight: 20 }

  const [session, setSession] = useState('98c15a28-c384-4d53-a2ba-96517ff2bdc8');
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [type, setType] = useState('h5s')

  // 测试数据
  // const [token, setToken] = useState('site2-ab4d');
  // const [protocol, setProtocol] = useState('https')
  // const [domain, setDomain] = useState('h5s.space365.cc')
  // const [port, setPort] = useState('18445')
  // const [url, setUrl] = useState('/api/v1/Login?user=admin&password=a11bc86505b74f870553e21dbec17952')

  //测试数据
  const [token, setToken] = useState('72d7');
  const [protocol, setProtocol] = useState('http')
  const [domain, setDomain] = useState('172.16.30.42')
  const [port, setPort] = useState('18085')
  const [url, setUrl] = useState('/api/v1/Login?user=admin&password=a11bc86505b74f870553e21dbec17952')

  async function login() {
    try {
      let res = await axios.get(url)
      if (res.data && res.data.strSession) {
        setSession(res.data.strSession)
      }
    } catch (error) {
      console.error('登录h5s失败', error)
    }
  }

  useEffect(() => {
    login()
  }, [url])

  const handleCancel = () => {
    setIsModalOpen(false);
  }

  return (
    <div style={{ width: '100%', height: '100%', overflow: 'hidden' }}>
      <div style={{
        width: '100%',
        height: 60,
        padding: '10px 20px',
        boxSizing: 'border-box',
        display: 'flex',
        alignItems: 'center',
      }}>
        <div style={paramStyle}>
          <button style={{ height: 30, cursor: 'pointer', background: type === 'rtc' ? 'red' : '' }} onClick={() => { setType('rtc') }}>RTC</button>
        </div>
        <div style={paramStyle}>
          <button style={{ height: 30, cursor: 'pointer', background: type === 'h5s' ? 'red' : '' }} onClick={() => { setType('h5s') }}>H5S</button>
        </div>
        <div style={paramStyle}>
          <div>protocol:</div>
          <Input style={{ width: 80, marginLeft: 20 }} value={protocol} onChange={(e) => { setProtocol(e.target.value) }} />
        </div>
        <div style={paramStyle}>
          <div>domain:</div>
          <Input style={{ width: 200, marginLeft: 20 }} value={domain} onChange={(e) => { setDomain(e.target.value) }} />
        </div>
        <div style={paramStyle}>
          <div>port:</div>
          <Input style={{ width: 80, marginLeft: 20 }} value={port} onChange={(e) => { setPort(e.target.value) }} />
        </div>
        <div style={paramStyle}>
          <div>session:</div>
          <Input style={{ width: 200, marginLeft: 20 }} value={session} onChange={(e) => { setSession(e.target.value) }} />
        </div>
        <div style={paramStyle}>
          <div>token:</div>
          <Input style={{ width: 200, marginLeft: 20 }} value={token} onChange={(e) => { setToken(e.target.value) }} />
        </div>
        <div style={paramStyle}>
          <div>url:</div>
          <Input style={{ width: 200, marginLeft: 20 }} value={url} onChange={(e) => { setUrl(e.target.value) }} />
        </div>
        <div style={paramStyle}>
          <button style={{ height: 30, cursor: 'pointer' }} onClick={() => { setIsModalOpen(true) }}>参数配置</button>
        </div>
      </div>

      <div style={{ height: 'calc(100% - 60px)', width: '100%' }}>
        <Layout
          type={type}
          protocol={protocol}
          domain={domain}
          port={port}
          session={session}
          token={token}
          onErrorEvent={(error) => { console.log(error) }}
        />
      </div>

      <Modal title="参数配置"
        open={isModalOpen}
        onCancel={handleCancel}
        footer={null}
      >
        <div>{`参数protocol：${protocol}`}</div>
        <div>{`参数domain：${domain}`}</div>
        <div>{`参数port：${port}`}</div>
        <div>{`参数session：${session}`}</div>
        <div>{`参数token：${token}`}</div>
        <div>{`参数url：${url}`}</div>
      </Modal>

    </div>
  )
}

export default App
