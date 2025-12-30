import React, { useEffect, useRef, useState } from 'react'
import axios from "axios"
import './layout.css'

export default function Layout({ protocol, domain, port, onErrorEvent, session, token, type }) {
    const [h5s, setH5s] = useState({})
    const [playOneStatus, setPlayOneStatus] = useState(false);
    const videoOneRef = useRef(null)
    const divRef = useRef(null)
    const aliveInterval = useRef(null)

    useEffect(() => {
        if (JSON.stringify(h5s) !== '{}' && session) {
            keepAlveInterval()
        }

        return () => {
            if (aliveInterval.current) {
                clearInterval(aliveInterval.current)
            }
        }
    }, [session, h5s])

    useEffect(() => {
        if (protocol && domain && port) {
            setH5s({ protocol: protocol, domain: domain, port: port })
        }
    }, [protocol, domain, port])

    //第一个框播放
    useEffect(() => {
        if (JSON.stringify(h5s) !== '{}' && session) {
            setPlayOneStatus(true)
            if (videoOneRef.current) { videoOneRef.current.disconnect() }
            const conf1 = {
                videoid: 'h5sVideoOne',
                protocol: h5s.protocol + ':', //'http:' or 'https:'
                host: `${h5s.domain}:${h5s.port}`, //'localhost:18445'
                rootpath: '/', // '/'
                session, //session got from login
                token, //token got from login
                streamprofile: 'main', // {string} - stream profile, main/sub or other predefine transcoding profile
                hlsver: 'v1', //v1 is for ts, v2 is for fmp4
                consolelog: 'true', // 'true' or 'false' enable/disable console.log
                showposter: 'false',
                onEvent: (e) => { onErrorEvent('h5s event ==》》》', e) },
            }
            let video = null;
            if (type === 'rtc') {
                video = new window.H5sPlayerRTC(conf1)
            } else {
                video = new window.H5sPlayerWS(conf1)
            }
            video.connect()
            videoOneRef.current = video
        }
        return () => {
            if (videoOneRef.current) {
                videoOneRef.current.disconnect()
            }
        }
    }, [h5s, session, token, type])

    async function keepAlveInterval() {
        try {
            await axios.get(`${h5s.protocol}://${h5s.domain}:${h5s.port}/api/v1/Keepalive?session=${session}`)
        } catch (error) {
            onErrorEvent(`KeepAlive失败: ${error}`)
        }
        aliveInterval.current = setInterval(async () => {
            try {
                await axios.get(`${h5s.protocol}://${h5s.domain}:${h5s.port}/api/v1/Keepalive?session=${session}`)
            } catch (error) {
                onErrorEvent(`KeepAlive失败: ${error}`)
            }
        }, 60000)
    }

    return (
        <div ref={divRef} style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
        }}>
            <div className='videoContainerLayoutLarge' style={{ width: '100%' }}>
                <video
                    className='h5sVideo'
                    id='h5sVideoOne'
                    muted
                    controls={true}
                    controlsList="nodownload"
                    disablePictureInPicture={true} />
                {
                    !playOneStatus && <div className='videoNoSignalCover'
                        style={{
                            width: '100%', height: '100%', display: 'flex',
                        }}>无信号</div>
                }
            </div>
        </div>
    )
}
