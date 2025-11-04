function createRTCSessionDescription(t) {
	return new RTCSessionDescription(t)
}
var gStrH5SPlayerVersion = "h5splayer r17.0.0131.2024";

function H5sPlayerWS(t) {
	this.onEvent = t.onEvent || null,this.sourceBuffer, this.buffer = [], this.t, this.video, this.s, this.i, this.o, this.h = 0, this.l = 0, this.u = 0, this.S = !1, this.v = !1, this.C = !1, this.H, this.p = 1, this.P = !0, void 0 !== t.consolelog && "false" === t.consolelog && (this.P = !1), this.R = t, !0 === this.P && console.log("[WS] Websocket Conf:", t), this.k = t.videoid, this.W = t.pbconf, this.T = t.token, void 0 === this.k ? (this.m = t.videodom, !0 === this.P && console.log("[WS] use dom directly", t.token)) : (this.m = document.getElementById(this.k), !0 === this.P && console.log("[WS] use videoid", t.token)), void 0 != this.m.I && (!0 === this.P && console.log("[WS] set latencyHint to 0"), this.m.I = 0), this.video = this.m, this.A, void 0 != this.W && "false" == this.W.showposter ? (this.A = this.R.protocol + "//" + this.R.host + this.R.rootpath + "api/v1/GetLoadingImage?session=" + this.R.session + "&refresh=" + Math.floor(1e6 * Math.random()), !0 === this.P && console.log("[WS] connect src", t.token), this.m.setAttribute("poster", this.A)) : (this.A = this.R.protocol + "//" + this.R.host + this.R.rootpath + "api/v1/GetImage?token=" + this.T + "&session=" + this.R.session + "&refresh=" + Math.floor(1e6 * Math.random()), !0 === this.P && console.log("[WS] connect src", t.token), this.m.setAttribute("poster", this.A))
}

function H5sPlayerRTC(t) {
	this.s, this.o, this.S = !1, this.v = !1, this.P = !0, void 0 !== t.consolelog && "false" === t.consolelog && (this.P = !1), this.R = t, this.k = t.videoid, this.W = t.pbconf, this.T = t.token, this.p = 1, void 0 === this.k ? (this.m = t.videodom, !0 === this.P && console.log("[RTC] use dom directly", t.token)) : (this.m = document.getElementById(this.k), !0 === this.P && console.log("[RTC] use videoid", t.token)), this.video = this.m, this.M = null, this.U = {
		optional: [{
			DtlsSrtpKeyAgreement: !0
		}]
	}, this.O = {
		mandatory: {
			offerToReceiveAudio: !0,
			offerToReceiveVideo: !0
		}
	}, this.N = {
		iceServers: []
	}, this.g = [], this.A, void 0 != this.W && "false" == this.W.showposter ? (this.A = this.R.protocol + "//" + this.R.host + this.R.rootpath + "api/v1/GetLoadingImage?session=" + this.R.session + "&refresh=" + Math.floor(1e6 * Math.random()), !0 === this.P && console.log("[WS] connect src", t.token), this.m.setAttribute("poster", this.A)) : (this.A = this.R.protocol + "//" + this.R.host + this.R.rootpath + "api/v1/GetImage?token=" + this.T + "&session=" + this.R.session + "&refresh=" + Math.floor(1e6 * Math.random()), !0 === this.P && console.log("[WS] connect src", t.token), this.m.setAttribute("poster", this.A)), this.J = new MediaStream
}

function H5sPlayerHls(t) {
	this.s, this.o, this.R = t, this.k = t.videoid, this.T = t.token, this.F, this._ = t.hlsver, this.P = !0, void 0 !== t.consolelog && "false" === t.consolelog && (this.P = !1), void 0 === this.k ? (this.m = t.videodom, !0 === this.P && console.log("[HLS] use dom directly", t.token)) : (this.m = document.getElementById(this.k), !0 === this.P && console.log("[HLS] use videoid", t.token)), this.D = this.m, this.D.type = "application/x-mpegURL", this.L = 0, this.B = 0;
	var s = this.R.protocol + "//" + window.location.host + "/api/v1/GetImage?token=" + this.T + "&session=" + this.R.session;
	this.m.setAttribute("poster", s)
}

function H5sPlayerAudio(t) {
	this.buffer = [], this.s, this.S = !1, this.v = !1, this.R = t, this.P = !0, void 0 !== t.consolelog && "false" === t.consolelog && (this.P = !1), !0 === this.P && console.log("[AUD] Aduio Player Conf:", t), this.T = t.token, this.V = new AudioContext
}

function H5sPlayerAudBack(t) {
	this.buffer = [], this.s, this.S = !1, this.v = !1, this.R = t, this.K = 0, this.G = 48e3, this.j = !1, this.P = !0, void 0 !== t.consolelog && "false" === t.consolelog && (this.P = !1), !0 === this.P && console.log("[AUDBACK] Aduio Back Conf:", t), this.T = t.token, this.V = new AudioContext, !0 === this.P && console.log("[AUDBACK] sampleRate", this.V.sampleRate), this.q()
}

function float32ToInt16(t) {
	for (var s = t.length, e = new Int16Array(s); s--;) e[s] = 32767 * Math.min(1, t[s]);
	return e
}

function H5sConference(t) {
	this.s, this.o, this.S = !1, this.v = !1, this.X = !1, this.Y, this.Z, this.$ = !1, this.tt = !1, this.st, this.et, this.it = [], this.ot = [], this.P = !0, void 0 !== t.consolelog && "false" === t.consolelog && (this.P = !1), void 0 !== t.nt && "true" === t.nt && (this.$ = !0), void 0 !== t.ht && "true" === t.ht && (this.tt = !0), this.R = t, void 0 === t.localvideoid ? (this.ct = t.localvideodom, !0 === this.P && console.log(t.token, "[CFE] local use dom directly")) : (this.ct = document.getElementById(t.localvideoid), !0 === this.P && console.log(t.token, "[CFE] local use videoid")), void 0 === t.remotevideoid ? (this.rt = t.remotevideodom, !0 === this.P && console.log(t.token, "[CFE] remote use dom directly")) : (this.rt = document.getElementById(t.remotevideoid), !0 === this.P && console.log(t.token, "[CFE] remote use videoid")), this.M = null, this.U = {
		optional: [{
			DtlsSrtpKeyAgreement: !0
		}]
	}, this.O = {
		mandatory: {
			offerToReceiveAudio: !0,
			offerToReceiveVideo: !0,
			lt: !1
		}
	}, this.N = {
		iceServers: []
	}, this.g = []
}

function makeLink(t, s, e) {
	const i = new Blob(t, {
			type: "video/webm"
		}),
		o = window.URL.createObjectURL(i),
		n = document.createElement("a");
	n.style.display = "none", n.href = o;
	const h = new Date;
	var c = s + "_" + h.getFullYear() + "-" + (h.getMonth() + 1) + "-" + h.getDate() + "-" + h.getHours() + "-" + h.getMinutes() + "-" + h.getSeconds() + e;
	n.download = c, document.body.appendChild(n), n.click(), setTimeout(() => {
		document.body.removeChild(n), window.URL.revokeObjectURL(o)
	}, 100)
}

function H5sRTCPush(t) {
	this.s, this.o, this.S = !1, this.v = !1, this.P = !0, void 0 !== t.consolelog && "false" === t.consolelog && (this.P = !1), this.R = t, this.k = t.localvideoid, this.dt = t.user, this.p = 1, void 0 === this.k ? (this.ut = t.localvideodom, !0 === this.P && console.log("[PUSH] use dom directly", t.user)) : (this.ut = document.getElementById(this.k), !0 === this.P && console.log("[PUSH] use videoid", t.user)), this.video = this.ut, this.M = null, this.U = {
		optional: [{
			DtlsSrtpKeyAgreement: !0
		}]
	}, this.O = {
		mandatory: {
			offerToReceiveAudio: !1,
			offerToReceiveVideo: !1
		}
	}, this.N = {
		iceServers: []
	}, this.g = []
}

function H5sRTCGetCapability(t, s) {
	var i = {},
		o = [],
		n = [],
		h = [],
		c = [];
	if (navigator.mediaDevices.getUserMedia({
			audio: !0,
			video: !0
		})
		.then(function(t) {
			t && t.getTracks()
				.forEach(t => {
					t.stop()
				})
		})
		.catch(function(t) {
			var s = "[PUSH] getUserMedia failed: " + t.name + " " + t.message;
			alert(s)
		}), window.RTCRtpTransceiver && "setCodecPreferences" in window.RTCRtpTransceiver.prototype) {
		const t = window.RTCRtpSender.getCapabilities("video")
			.codecs;
		var r = !1,
			a = !1;
		for (let s = 0; s !== t.length; ++s) {
			const e = t[s];
			["video/red", "video/ulpfec", "video/rtx"].includes(e.mimeType) || (["video/VP9"].includes(e.mimeType) ? r = !0 : ["video/H264"].includes(e.mimeType) && (a = !0))
		}
		1 == r && o.push("VP9"), 1 == a && o.push("H264")
	} else o.push("Default");
	navigator.mediaDevices.enumerateDevices()
		.then(function(s) {
			for (let t = 0; t !== s.length; ++t) {
				const i = s[t];
				var e = {};
				e.id = i.deviceId, e.name = i.label, "audioinput" === i.kind ? n.push(e) : "audiooutput" === i.kind ? h.push(e) : "videoinput" === i.kind && c.push(e)
			}
			i.videocodec = o, i.videoin = c, i.audioin = n, i.audioout = h, t(i)
		})
		.catch(function(t) {
			alert("[PUSH] enumerateDevices failed", e)
		})
}

function H5sGetClientWSDecoder() {
	var t, s = 'video/mp4; codecs="avc1.42E01E, mp4a.40.2"';
	"MediaSource" in window && MediaSource.isTypeSupported(s) && (t = "H264");
	s = 'video/mp4; codecs="hev1.1.6.L93.B0, mp4a.40.2"';
	return "MediaSource" in window && MediaSource.isTypeSupported(s) && (t += " H265"), t
}
console.log("[h5s]", gStrH5SPlayerVersion), H5sPlayerWS.prototype.ft = function() {
	if (!0 === this.S) {
		!0 === this.P && console.log("[WS] Reconnect...");
		var t = this.A + "&update=" + this.p;
		this.m.setAttribute("poster", t), !0 === this.P && console.log("[WS] Reconnect image", t), this.p++, this.St(this.T), this.S = !1
	}
}, H5sPlayerWS.prototype.vt = function(t) {
	var s;
	!0 === this.P && console.log("[WS] H5SWebSocketClient");
	try {
		"http:" == this.R.protocol && (s = "undefined" != typeof MozWebSocket ? new MozWebSocket("ws://" + this.R.host + t) : new WebSocket("ws://" + this.R.host + t)), "https:" == this.R.protocol && (!0 === this.P && console.log(this.R.host), s = "undefined" != typeof MozWebSocket ? new MozWebSocket("wss://" + this.R.host + t) : new WebSocket("wss://" + this.R.host + t)), !0 === this.P && console.log(this.R.host)
	} catch (t) {
		return void alert("WebSocketClient error")
	}
	return s
}, H5sPlayerWS.prototype.Ct = function() {
	if (null !== this.sourceBuffer && void 0 !== this.sourceBuffer) {
		if (0 !== this.buffer.length && !this.sourceBuffer.updating) try {
			var t = this.buffer.shift(),
				s = new Uint8Array(t);
			this.sourceBuffer.appendBuffer(s)
		} catch (t) {
			!0 === this.P && console.log(t), this.s.close()
		}
	} else !0 === this.P && console.log("[WS] is null or undefined", this.sourceBuffer)
}, H5sPlayerWS.prototype.Ht = function() {
	try {
		var t = {
			cmd: "H5_KEEPALIVE"
		};
		this.s.send(JSON.stringify(t))
	} catch (t) {
		!0 === this.P && console.log(t)
	}
}, H5sPlayerWS.prototype.yt = function(t) {
	return t.data, ArrayBuffer, "string" == typeof t.data ? (!0 === this.P && console.log("[WS] string"), void(void 0 != this.W && void 0 != this.W.callback && this.W.callback(t.data, this.W.userdata))) : !0 !== this.v ? !1 === this.C ? (this.H = String.fromCharCode.apply(null, new Uint8Array(t.data)), this.pt(this), void(this.C = !0)) : (this.buffer.push(t.data), void this.Ct()) : void 0
}, H5sPlayerWS.prototype.pt = function(t) {
	try {
		window.MediaSource = window.MediaSource || window.WebKitMediaSource, window.MediaSource || !0 === t.P && console.log("[WS] MediaSource API is not available");
		var s = 'video/mp4; codecs="avc1.42E01E, mp4a.40.2"';
		"MediaSource" in window && MediaSource.isTypeSupported(s) ? !0 === t.P && console.log("[WS] MIME type or codec: ", s) : !0 === t.P && console.log("[WS] Unsupported MIME type or codec: ", s), t.t = new window.MediaSource, t.video.autoplay = !0, !0 === t.P && console.log(t.k);
		t.video.src = window.URL.createObjectURL(t.t), t.t.addEventListener("sourceopen", t.Pt.bind(t), !1)
	} catch (s) {
		!0 === t.P && console.log(s)
	}
}, H5sPlayerWS.prototype.Pt = function() {
	!0 === this.P && console.log("[WS] Add SourceBuffer", this.H), this.sourceBuffer = this.t.addSourceBuffer(this.H), this.t.duration = 1 / 0, this.t.removeEventListener("sourceopen", this.Pt, !1), this.sourceBuffer.addEventListener("updateend", this.Ct.bind(this), !1);
	this.H && this.onEvent && this.onEvent({type: 'receivesource', data: null})
}, H5sPlayerWS.prototype.St = function(t) {
	var onEvent = this.onEvent
	if (this.video.autoplay = !0, window.MediaSource = window.MediaSource || window.WebKitMediaSource, window.MediaSource) {
		var s = "false",
			e = 'video/mp4; codecs="hev1.1.6.L93.B0, mp4a.40.2"';
		"MediaSource" in window && MediaSource.isTypeSupported(e) ? (!0 === this.P && console.log("[WS] MIME type or codec: ", e), s = "true") : (!0 === this.P && console.log("[WS] Unsupported MIME type or codec: ", e), s = "false");
		var i = "api/v1/h5swsapi",
			o = "main";
		if (void 0 === this.R.streamprofile || (o = this.R.streamprofile), void 0 === this.W) i = this.R.rootpath + i + "?token=" + t + "&hevc=" + s + "&profile=" + o + "&session=" + this.R.session;
		else {
			var n = "false",
				h = "fake";
			void 0 === this.W.serverpb || (n = this.W.serverpb), void 0 === this.W.filename || (h = this.W.filename);
			var c = this.W.begintime;
			void 0 === this.W.moveto || (c = this.W.moveto), i = this.R.rootpath + i + "?token=" + t + "&playback=true&profile=" + o + "&serverpb=" + n + "&begintime=" + encodeURIComponent(this.W.begintime) + "&endtime=" + encodeURIComponent(this.W.endtime) + "&moveto=" + encodeURIComponent(c) + "&filename=" + h + "&session=" + this.R.session
		}
		this.R.session, !0 === this.P && console.log(i), this.s = this.vt(i), !0 === this.P && console.log("[WS] setupWebSocket", this.s), this.s.binaryType = "arraybuffer", this.s.wt = this, this.s.onmessage = this.yt.bind(this), this.s.onopen = function() {
			!0 === this.wt.P && console.log("[WS] wsSocket.onopen", this.wt), this.wt.i = setInterval(this.wt.Rt.bind(this.wt), 1e4), this.wt.o = setInterval(this.wt.Ht.bind(this.wt), 1e3), void 0 != this.wt.W && "true" === this.wt.W.autoplay && this.wt.start()
		}, this.s.onclose = function() {
			if(onEvent) onEvent({type: 'socket closed', data: null});
			!0 === this.wt.P && console.log("[WS] wsSocket.onclose", this.wt), !0 === this.wt.v ? !0 === this.wt.P && console.log("[WS] wsSocket.onclose disconnect") : this.wt.S = !0;
			try {
				this.wt.kt(this.wt)
			} catch (t) {}
			this.wt.Et(this.wt), this.wt.H = "", this.wt.C = !1
		}
	} else !0 === this.P && console.log("[WS] MediaSource API is not available")
}, H5sPlayerWS.prototype.kt = function(t) {
	!0 === t.P && console.log("[WS] Cleanup Source Buffer", t);
	try {
		Array.from(t.t.sourceBuffers)
			.includes(t.sourceBuffer) && !t.sourceBuffer.updating && (t.sourceBuffer.removeEventListener("updateend", t.Ct, !1), t.sourceBuffer.abort(), document.documentMode || /Edge/.test(navigator.userAgent) || t.t.removeSourceBuffer(t.sourceBuffer)), t.video.src = "", t.video.load(), t.sourceBuffer = null, t.t = null, t.buffer = []
	} catch (s) {
		!0 === t.P && console.log(s)
	}
}, H5sPlayerWS.prototype.Et = function(t) {
	!0 === t.P && console.log("[WS] CleanupWebSocket", t), clearInterval(t.o), clearInterval(t.i), t.h = 0, t.l = 0, t.u = 0
}, H5sPlayerWS.prototype.Rt = function() {
	if (void 0 === this.W) {
		if (void 0 === this.R.Wt);
		else if ("false" == this.R.Wt) return void(!0 === this.P && console.log("[WS] Stream check has been disabled ", this));
		!0 === this.v && (!0 === this.P && console.log("[WS] CheckSourceBuffer has been disconnect", this) && this.onEvent && this.onEvent({type: 'disconnected', data: null}), clearInterval(this.o), clearInterval(this.i), clearInterval(this.Tt));
		try {
			if(!this.sourceBuffer){
				return this.onEvent && this.onEvent({type:'nosource', data: null})
			}
			if (!0 === this.P && console.log("[WS] CheckSourceBuffer", this), this.sourceBuffer.buffered.length <= 0) {
				if (this.h++, this.h > 8) return !0 === this.P && console.log("[WS] CheckSourceBuffer Close 1"), clearInterval(this.o), void this.s.close(), this.onEvent && this.onEvent({type: 'closed', data: null});
			} else {
				this.h = 0;
				this.sourceBuffer.buffered.start(0);
				var t = this.sourceBuffer.buffered.end(0),
					s = t - this.video.currentTime;
				if (s > 5) return !0 === this.P && console.log("[WS] CheckSourceBuffer Close 2", s), this.onEvent && this.onEvent({type: 'closed', data: null}), clearInterval(this.o), void this.s.close();
				if (t == this.l) {
					if (this.u++, this.u > 3) return !0 === this.P && console.log("[WS] CheckSourceBuffer Close 3"), this.onEvent && this.onEvent({type: 'closed', data: null}), clearInterval(this.o), void this.s.close()
				} else this.u = 0;
				this.l = t
			}
		} catch (t) {
			!0 === this.P && console.log(t), clearInterval(this.o), this.s.close()
		}
	}
}, H5sPlayerWS.prototype.connect = function() {
	this.St(this.T), this.Tt = setInterval(this.ft.bind(this), 800)
}, H5sPlayerWS.prototype.disconnect = function() {
	!0 === this.P && console.log("[WS] disconnect", this), this.v = !0, clearInterval(this.Tt);
	try {
		null != this.s && (this.video.src = "", this.s.close(), this.s = null)
	} catch (t) {}!0 === this.P && console.log("[WS] disconnect", this)
}, H5sPlayerWS.prototype.start = function() {
	try {
		var t = {
			cmd: "H5_START"
		};
		this.s.send(JSON.stringify(t))
	} catch (t) {
		!0 === this.P && console.log(t)
	}
}, H5sPlayerWS.prototype.pause = function() {
	try {
		var t = {
			cmd: "H5_PAUSE"
		};
		this.s.send(JSON.stringify(t))
	} catch (t) {
		!0 === this.P && console.log(t)
	}
}, H5sPlayerWS.prototype.resume = function() {
	try {
		var t = {
			cmd: "H5_RESUME"
		};
		this.s.send(JSON.stringify(t))
	} catch (t) {
		!0 === this.P && console.log(t)
	}
}, H5sPlayerWS.prototype.seek = function(t) {
	try {
		var s = {
			cmd: "H5_SEEK"
		};
		s.nSeekTime = t, this.s.send(JSON.stringify(s))
	} catch (t) {
		!0 === this.P && console.log(t)
	}
}, H5sPlayerWS.prototype.moveto = function(t) {
	try {
		var s = {
			cmd: "H5_MOVETO"
		};
		s.strMovetoTime = t, this.s.send(JSON.stringify(s))
	} catch (t) {
		!0 === this.P && console.log(t)
	}
}, H5sPlayerWS.prototype.speed = function(t) {
	try {
		var s = {
			cmd: "H5_SPEED"
		};
		s.nSpeed = t, this.s.send(JSON.stringify(s))
	} catch (t) {
		!0 === this.P && console.log(t)
	}
}, H5sPlayerRTC.prototype.ft = function() {
	if (!0 === this.S) {
		!0 === this.P && console.log("[RTC] Reconnect...");
		var t = this.A + "&update=" + this.p;
		this.m.setAttribute("poster", t), !0 === this.P && console.log("[RTC] Reconnect image", t), this.p++, this.St(this.T), this.S = !1
	}
}, H5sPlayerRTC.prototype.vt = function(t) {
	var s;
	!0 === this.P && console.log("[RTC] H5SWebSocketClient");
	try {
		"http:" == this.R.protocol && (s = "undefined" != typeof MozWebSocket ? new MozWebSocket("ws://" + this.R.host + t) : new WebSocket("ws://" + this.R.host + t)), "https:" == this.R.protocol && (!0 === this.P && console.log(this.R.host), s = "undefined" != typeof MozWebSocket ? new MozWebSocket("wss://" + this.R.host + t) : new WebSocket("wss://" + this.R.host + t)), !0 === this.P && console.log(this.R.host)
	} catch (t) {
		return void alert("WebSocketClient error")
	}
	return s
}, H5sPlayerRTC.prototype.Ht = function() {
	try {
		var t = {
			type: "keepalive"
		};
		this.s.send(JSON.stringify(t))
	} catch (t) {
		!0 === this.P && console.log(t)
	}
}, H5sPlayerRTC.prototype.It = function(t) {
	if (t.candidate) {
		var s;
		!0 === this.P && console.log("[RTC] onIceCandidate currentice", t.candidate), s = t.candidate, !0 === this.P && console.log("[RTC] onIceCandidate currentice", JSON.stringify(s));
		var e = JSON.parse(JSON.stringify(s));
		e.type = "remoteice", !0 === this.P && console.log("[RTC] onIceCandidate currentice new", JSON.stringify(e)), this.s.send(JSON.stringify(e))
	} else !0 === this.P && console.log("End of candidates.")
}, H5sPlayerRTC.prototype.At = function(t) {
	if (!0 === this.P && console.log("[RTC] Remote track added:" + JSON.stringify(t.track.kind)), this.J.addTrack(t.track), "audio" != t.track.kind) {
		var s = this.m;
		s.srcObject = this.J, s.play()
	}
}, H5sPlayerRTC.prototype.Mt = function() {
	!0 === this.P && console.log("[RTC] createPeerConnection  config: " + JSON.stringify(this.N) + " option:" + JSON.stringify(this.U));
	var t = new RTCPeerConnection(this.N, this.U),
		s = this;
	return t.onicecandidate = function(t) {
		s.It.call(s, t)
	}, t.ontrack = function(t) {
		s.At.call(s, t)
	}, t.oniceconnectionstatechange = function(e) {
		!0 === s.P && console.log("[RTC] oniceconnectionstatechange  state: " + t.iceConnectionState)
	}, !0 === this.P && console.log("[RTC] Created RTCPeerConnnection with config: " + JSON.stringify(this.N) + "option:" + JSON.stringify(this.U)), t
}, H5sPlayerRTC.prototype.bt = function(t) {
	!0 === this.P && console.log("[RTC] ProcessRTCOffer", t);
	try {
		this.M = this.Mt(), this.g.length = 0;
		var s = this;
		!0 === this.P && console.log("[RTC] createRTCSessionDescription "), this.M.setRemoteDescription(createRTCSessionDescription(t)), this.M.createAnswer(this.O)
			.then(function(t) {
				!0 === s.P && console.log("[RTC] Create answer:" + JSON.stringify(t)), s.M.setLocalDescription(t, function() {
					!0 === s.P && console.log("[RTC] ProcessRTCOffer createAnswer", t), s.s.send(JSON.stringify(t))
				}, function() {})
			}, function(t) {
				alert("[RTC] Create awnser error:" + JSON.stringify(t))
			})
	} catch (t) {
		this.disconnect(), alert("[RTC] connect error: " + t)
	}
}, H5sPlayerRTC.prototype.Ut = function(t) {
	!0 === this.P && console.log("[RTC] ProcessRemoteIce", t);
	try {
		var s = new RTCIceCandidate({
			sdpMLineIndex: t.sdpMLineIndex,
			candidate: t.candidate
		});
		!0 === this.P && console.log("[RTC] ProcessRemoteIce", s), !0 === this.P && console.log("[RTC] Adding ICE candidate :" + JSON.stringify(s)), this.M.addIceCandidate(s, function() {}, function(t) {
			console.log("[RTC] addIceCandidate error:" + JSON.stringify(t))
		})
	} catch (t) {
		alert("connect ProcessRemoteIce error: " + t)
	}
}, H5sPlayerRTC.prototype.yt = function(t) {
	t.data, ArrayBuffer, t.data, !0 === this.P && console.log("[RTC] RTC received ", t.data);
	var s = JSON.parse(t.data);
	return !0 === this.P && console.log("[RTC] Get Message type ", s.type), "offer" === s.type ? (!0 === this.P && console.log("[RTC] Process Message type ", s.type), void this.bt(s)) : "iceserver" === s.type ? (!0 === this.P && console.log("[RTC] Process Message type ", s.type), this.N.iceServers = s.iceServers, this.N.iceTransportPolicy = s.iceTransportPolicy, void(!0 === this.P && console.log("[RTC] Iceserver:", this.N))) : "remoteice" === s.type ? (!0 === this.P && console.log("[RTC] Process Message type ", s.type), void this.Ut(s)) : void(void 0 != this.W && void 0 != this.W.callback && this.W.callback(t.data, this.W.userdata))
}, H5sPlayerRTC.prototype.St = function(t) {
	this.video.autoplay = !0;
	var s = "api/v1/h5srtcapi";
	void 0 === this.R.rtcengine || "v2" === this.R.rtcengine && (s = "api/v1/h5srtcapi2"), !0 === this.P && console.log("[RTC] API path", s);
	var e = "main";
	void 0 === this.R.streamprofile || (e = this.R.streamprofile);
	var i = "false",
		o = 'video/mp4; codecs="hev1.1.6.L93.B0, mp4a.40.2"';
	if ("MediaSource" in window && MediaSource.isTypeSupported(o) || (!0 === this.P && console.log("[RTC] Unsupported MIME type or codec: ", o), i = "false"), void 0 === this.W) s = this.R.rootpath + s + "?token=" + t + "&hevc=" + i + "&profile=" + e + "&session=" + this.R.session;
	else {
		var n = "false",
			h = "fake";
		void 0 === this.W.serverpb || (n = this.W.serverpb), void 0 === this.W.filename || (h = this.W.filename);
		var c = this.W.begintime;
		void 0 === this.W.moveto || (c = this.W.moveto), s = this.R.rootpath + s + "?token=" + t + "&playback=true&hevc=" + i + "&profile=" + e + "&serverpb=" + n + "&begintime=" + encodeURIComponent(this.W.begintime) + "&endtime=" + encodeURIComponent(this.W.endtime) + "&moveto=" + encodeURIComponent(c) + "&filename=" + h + "&session=" + this.R.session
	}!0 === this.P && console.log(s), this.s = this.vt(s), !0 === this.P && console.log("[RTC] setupWebSocket", this.s), this.s.binaryType = "arraybuffer", this.s.wt = this, this.s.onmessage = this.yt.bind(this), this.s.onopen = function() {
		!0 === this.wt.P && console.log("[RTC] wsSocket.onopen", this.wt);
		var t = {
			type: "open"
		};
		this.wt.s.send(JSON.stringify(t)), this.wt.o = setInterval(this.wt.Ht.bind(this.wt), 1e3), void 0 != this.wt.W && "true" === this.wt.W.autoplay && this.wt.start()
	}, this.s.onclose = function() {
		!0 === this.P && console.log("[RTC] wsSocket.onclose", this.wt), !0 === this.wt.v ? !0 === this.wt.P && console.log("[RTC] wsSocket.onclose disconnect") : this.wt.S = !0, this.wt.Et(this.wt)
	}
}, H5sPlayerRTC.prototype.Et = function(t) {
	!0 === t.P && console.log("[RTC] CleanupWebSocket", t), clearInterval(t.o)
}, H5sPlayerRTC.prototype.connect = function() {
	this.St(this.T), this.Tt = setInterval(this.ft.bind(this), 3e3)
}, H5sPlayerRTC.prototype.disconnect = function() {
	if (!0 === this.P && console.log("[RTC] disconnect", this), this.v = !0, clearInterval(this.Tt), null != this.s && (this.s.close(), this.s = null), this.m && (this.m.src = ""), this.M) {
		try {
			this.M.close()
		} catch (t) {
			!0 === this.P && console.log("[RTC] close peer connection failed:" + t)
		}
		this.M = null
	}!0 === this.P && console.log("[RTC] disconnect", this)
}, H5sPlayerRTC.prototype.start = function() {
	try {
		var t = {
			cmd: "H5_START"
		};
		this.s.send(JSON.stringify(t))
	} catch (t) {
		!0 === this.P && console.log(t)
	}
}, H5sPlayerRTC.prototype.pause = function() {
	try {
		var t = {
			cmd: "H5_PAUSE"
		};
		this.s.send(JSON.stringify(t))
	} catch (t) {
		!0 === this.P && console.log(t)
	}
}, H5sPlayerRTC.prototype.resume = function() {
	try {
		var t = {
			cmd: "H5_RESUME"
		};
		this.s.send(JSON.stringify(t))
	} catch (t) {
		!0 === this.P && console.log(t)
	}
}, H5sPlayerRTC.prototype.seek = function(t) {
	try {
		var s = {
			cmd: "H5_SEEK"
		};
		s.nSeekTime = t, this.s.send(JSON.stringify(s))
	} catch (t) {
		!0 === this.P && console.log(t)
	}
}, H5sPlayerRTC.prototype.moveto = function(t) {
	try {
		var s = {
			cmd: "H5_MOVETO"
		};
		s.strMovetoTime = t, this.s.send(JSON.stringify(s))
	} catch (t) {
		!0 === this.P && console.log(t)
	}
}, H5sPlayerRTC.prototype.speed = function(t) {
	try {
		var s = {
			cmd: "H5_SPEED"
		};
		s.nSpeed = t, this.s.send(JSON.stringify(s))
	} catch (t) {
		!0 === this.P && console.log(t)
	}
}, H5sPlayerHls.prototype.vt = function(t) {
	var s;
	!0 === this.P && console.log("[HLS] H5SWebSocketClient");
	try {
		"http:" == this.R.protocol && (s = "undefined" != typeof MozWebSocket ? new MozWebSocket("ws://" + this.R.host + t) : new WebSocket("ws://" + this.R.host + t)), "https:" == this.R.protocol && (!0 === this.P && console.log("[HLS] ", this.R.host), s = "undefined" != typeof MozWebSocket ? new MozWebSocket("wss://" + this.R.host + t) : new WebSocket("wss://" + this.R.host + t)), !0 === this.P && console.log(this.R.host)
	} catch (t) {
		return void alert("WebSocketClient error")
	}
	return s
}, H5sPlayerHls.prototype.Ht = function() {
	try {
		var t = {
			type: "keepalive"
		};
		this.s.send(JSON.stringify(t))
	} catch (t) {
		!0 === this.P && console.log(t)
	}
}, H5sPlayerHls.prototype.yt = function(t) {
	!0 === this.P && console.log("[HLS] HLS received ", t.data)
}, H5sPlayerHls.prototype.St = function(t) {
	var s = "api/v1/h5swscmnapi";
	s = this.R.rootpath + s + "?token=" + t + "&session=" + this.R.session, !0 === this.P && console.log(s), this.s = this.vt(s), !0 === this.P && console.log("[HLS] setupWebSocket", this.s), this.s.binaryType = "arraybuffer", this.s.wt = this, this.s.onmessage = this.yt.bind(this), this.s.onopen = function() {
		!0 === this.wt.P && console.log("[HLS] wsSocket.onopen", this.wt), this.wt.o = setInterval(this.wt.Ht.bind(this.wt), 1e3)
	}, this.s.onclose = function() {
		!0 === this.wt.P && console.log("[HLS] wsSocket.onclose", this.wt), this.wt.Et(this.wt)
	}
}, H5sPlayerHls.prototype.Et = function(t) {
	!0 === t.P && console.log("[HLS] H5sPlayerHls CleanupWebSocket", t), clearInterval(t.o)
}, H5sPlayerHls.prototype.Ot = function() {
	!0 === this.P && console.log("[HLS]  video.ended", this.D.ended), !0 === this.P && console.log("[HLS] video.currentTime", this.D.currentTime);
	var t = this.D.currentTime,
		s = t - this.L;
	!0 === this.P && console.log("[HLS]  diff", s), 0 === s && this.B++, this.L = t, this.B > 3 && (null != this.s && (this.s.close(), this.s = null), this.St(this.T), !0 === this.P && console.log("[HLS] reconnect"), this.D.src = "", this.L = 0, this.B = 0, this.D.src = this.R.protocol + "//" + this.R.host + this.R.rootpath + "hls/" + this._ + "/" + this.T + "/hls.m3u8", this.D.play())
}, H5sPlayerHls.prototype.connect = function() {
	this.St(this.T), this.L = 0, this.B = 0, this.D.onended = function(t) {
		!0 === this.P && console.log("[HLS] The End")
	}, this.D.onpause = function(t) {
		!0 === this.P && console.log("[HLS] Pause")
	}, this.D.onplaying = function(t) {
		!0 === this.P && console.log("[HLS] Playing")
	}, this.D.onseeking = function(t) {
		!0 === this.P && console.log("[HLS] seeking")
	}, this.D.onvolumechange = function(t) {
		!0 === this.P && console.log("[HLS] volumechange")
	}, this.D.src = this.R.protocol + "//" + this.R.host + this.R.rootpath + "hls/" + this._ + "/" + this.T + "/hls.m3u8", this.D.play(), this.F = setInterval(this.Ot.bind(this), 3e3)
}, H5sPlayerHls.prototype.disconnect = function() {
	clearInterval(this.F), this.L = 0, this.B = 0, null != this.s && (this.s.close(), this.s = null), !0 === this.P && console.log("[HLS] disconnect", this)
}, H5sPlayerAudio.prototype.vt = function(t) {
	var s;
	!0 === this.P && console.log("[AUD] H5SWebSocketClient");
	try {
		"http:" == this.R.protocol && (s = "undefined" != typeof MozWebSocket ? new MozWebSocket("ws://" + this.R.host + t) : new WebSocket("ws://" + this.R.host + t)), "https:" == this.R.protocol && (!0 === this.P && console.log(this.R.host), s = "undefined" != typeof MozWebSocket ? new MozWebSocket("wss://" + this.R.host + t) : new WebSocket("wss://" + this.R.host + t)), !0 === this.P && console.log(this.R.host)
	} catch (t) {
		return void alert("WebSocketClient error")
	}
	return s
}, H5sPlayerAudio.prototype.Ht = function() {
	try {
		this.s.send("keepalive")
	} catch (t) {
		!0 === this.P && console.log(t)
	}
}, H5sPlayerAudio.prototype.yt = function(t) {
	for (var s = new Int16Array(t.data), e = s.length, i = this.V.createBuffer(1, e, 8e3), o = 0; o < 1; o++)
		for (var n = i.getChannelData(o), h = 0; h < e; h++) n[h] = s[h] / 16383.5;
	var c = this.V.createBufferSource();
	c.buffer = i, c.connect(this.V.destination), c.start()
}, H5sPlayerAudio.prototype.Et = function(t) {
	!0 === t.P && console.log("[AUD] CleanupWebSocket", t), clearInterval(t.o)
}, H5sPlayerAudio.prototype.St = function(t) {
	var s = "api/v1/h5saudapi";
	s = this.R.rootpath + s + "?token=" + t + "&session=" + this.R.session, !0 === this.P && console.log(s), this.s = this.vt(s), !0 === this.P && console.log("[AUD] setupWebSocket for audio", this.s), this.s.binaryType = "arraybuffer", this.s.wt = this, this.s.onmessage = this.yt.bind(this), this.s.onopen = function() {
		!0 === this.wt.P && console.log("[AUD] wsSocket.onopen", this.wt), this.wt.o = setInterval(this.wt.Ht.bind(this.wt), 1e3)
	}, this.s.onclose = function() {
		!0 === this.wt.P && console.log("[AUD] wsSocket.onclose", this.wt), this.wt.Et(this.wt)
	}
}, H5sPlayerAudio.prototype.connect = function() {
	this.St(this.T)
}, H5sPlayerAudio.prototype.disconnect = function() {
	!0 === this.P && console.log("[AUD] disconnect", this), null != this.s && (this.s.close(), this.s = null), !0 === this.P && console.log("[AUD] disconnect", this)
}, H5sPlayerAudBack.prototype.vt = function(t) {
	var s;
	!0 === this.P && console.log("[AUDBACK] H5SWebSocketClient");
	try {
		"http:" == this.R.protocol && (s = "undefined" != typeof MozWebSocket ? new MozWebSocket("ws://" + this.R.host + t) : new WebSocket("ws://" + this.R.host + t)), "https:" == this.R.protocol && (!0 === this.P && console.log(this.R.host), s = "undefined" != typeof MozWebSocket ? new MozWebSocket("wss://" + this.R.host + t) : new WebSocket("wss://" + this.R.host + t)), !0 === this.P && console.log(this.R.host)
	} catch (t) {
		return void alert("WebSocketClient error")
	}
	return s
}, H5sPlayerAudBack.prototype.Ht = function() {
	try {
		this.s.send("keepalive")
	} catch (t) {
		!0 === this.P && console.log(t)
	}
}, H5sPlayerAudBack.prototype.yt = function(t) {}, H5sPlayerAudBack.prototype.Et = function(t) {
	!0 === this.P && console.log("[AUDBACK] CleanupWebSocket", t), clearInterval(t.o)
}, H5sPlayerAudBack.prototype.q = function() {
	!0 === this.P && console.log("[AUDBACK] sampleRate", this.V.sampleRate), navigator.getUserMedia = navigator.getUserMedia || navigator.webkitGetUserMedia || navigator.mozGetUserMedia || navigator.Nt;
	try {
		navigator.getUserMedia({
			video: !1,
			audio: !0
		}, this.gt.bind(this))
	} catch (s) {
		var t = "[AUDBACK] Audio back getUserMedia failed: " + s.name + " " + s.message;
		return void alert(t)
	}
}, H5sPlayerAudBack.prototype.Jt = function() {
	this.j = !0
}, H5sPlayerAudBack.prototype.St = function(t) {
	var s = "api/v1/h5saudbackapi";
	s = this.R.rootpath + s + "?token=" + t + "&samplerate=" + this.G + "&session=" + this.R.session, !0 === this.P && console.log(s), this.s = this.vt(s), !0 === this.P && console.log("[AUDBACK] setupWebSocket for audio back", this.s), this.s.binaryType = "arraybuffer", this.s.wt = this, this.s.onmessage = this.yt.bind(this), this.s.onopen = this.Jt.bind(this), this.s.onclose = function() {
		!0 === this.P && console.log("[AUDBACK] wsSocket.onclose", this.wt), this.wt.Et(this.wt)
	}
}, H5sPlayerAudBack.prototype.Ft = function(t) {
	var s = float32ToInt16(t.inputBuffer.getChannelData(0));
	!0 === this.j && this.s && this.s.send(s)
}, H5sPlayerAudBack.prototype.gt = function(t) {
	try {
		var s = this.V.createMediaStreamSource(t),
			e = this.V.createScriptProcessor(1024, 1, 1);
		s.connect(e), e.connect(this.V.destination), e.onaudioprocess = this.Ft.bind(this)
	} catch (t) {
		return void alert("Audio intecomm error", t)
	}
}, H5sPlayerAudBack.prototype.connect = function() {
	this.St(this.T)
}, H5sPlayerAudBack.prototype.disconnect = function() {
	!0 === this.P && console.log("[AUDBACK] disconnect", this), null != this.s && (this.s.close(), this.s = null), !0 === this.P && console.log("[AUDBACK] disconnect", this)
}, H5sConference.prototype.ft = function() {
	!0 === this.S && (!0 === this.P && console.log("Reconnect..."), this.St(this.T), this.S = !1)
}, H5sConference.prototype.vt = function(t) {
	var s;
	!0 === this.P && console.log("[CFE] H5SWebSocketClient");
	try {
		"http:" == this.R.protocol && (s = "undefined" != typeof MozWebSocket ? new MozWebSocket("ws://" + this.R.host + t) : new WebSocket("ws://" + this.R.host + t)), "https:" == this.R.protocol && (!0 === this.P && console.log(this.R.host), s = "undefined" != typeof MozWebSocket ? new MozWebSocket("wss://" + this.R.host + t) : new WebSocket("wss://" + this.R.host + t)), !0 === this.P && console.log(this.R.host)
	} catch (t) {
		return void alert("WebSocketClient error")
	}
	return s
}, H5sConference.prototype.Ht = function() {
	try {
		var t = {
				type: "CFE_CMD_KEEPALIVE"
			},
			s = {};
		s.strId = this.Y, t.keepalive = s, this.s.send(JSON.stringify(t))
	} catch (t) {
		!0 === this.P && console.log(t)
	}
}, H5sConference.prototype.It = function(t) {
	if (t.candidate) {
		var s;
		!0 === this.P && console.log("[CFE] onIceCandidate currentice", t.candidate), s = t.candidate, !0 === this.P && console.log("[CFE] onIceCandidate currentice", JSON.stringify(s));
		var e = {
				type: "CFE_CMD_REMOTE_ICE"
			},
			i = {};
		console.log("[CFE] remote Ice to", this.Z), i.strTo = this.Z, i.msg = s, e.remoteIce = i, this.s.send(JSON.stringify(e))
	} else !0 === this.P && console.log("[CFE] End of candidates.")
}, H5sConference.prototype._t = function(t) {
	!0 === this.P && console.log("[CFE] ondataavailableLocal", t.data), this.it.push(t.data), "inactive" == this.st.state && makeLink(this.it, "local", ".webm")
}, H5sConference.prototype.Dt = function(t) {
	!0 === this.P && console.log("[CFE] ondataavailableRemote", t.data), this.ot.push(t.data), "inactive" == this.et.state && makeLink(this.ot, "remote", ".webm")
}, H5sConference.prototype.At = function(t) {
	var s;
	!0 === this.P && console.log("[CFE] Remote track added:" + JSON.stringify(t)), s = t.Lt ? t.Lt[0] : t.stream;
	var e = this.rt;
	if (e.srcObject !== s) {
		e.srcObject = s, e.play();
		try {
			1 == this.$ && (!0 === this.P && console.log("[CFE] Start local record..."), this.st = new MediaRecorder(this.Bt), this.st.ondataavailable = this._t.bind(this), this.st.start()), 1 == this.tt && (!0 === this.P && console.log("[CFE] Start remote record..."), this.et = new MediaRecorder(s), this.et.ondataavailable = this.Dt.bind(this), this.et.start())
		} catch (t) {
			alert("start record error: " + t)
		}
	}
}, H5sConference.prototype.Mt = function() {
	!0 === this.P && console.log("[CFE] createPeerConnection  config: " + JSON.stringify(this.N) + " option:" + JSON.stringify(this.U));
	var t = new RTCPeerConnection(this.N, this.U),
		s = this;
	return t.onicecandidate = function(t) {
		s.It.call(s, t)
	}, void 0 !== t.ontrack ? t.ontrack = function(t) {
		s.At.call(s, t)
	} : t.onaddstream = function(t) {
		s.At.call(s, t)
	}, t.oniceconnectionstatechange = function(s) {
		!0 === this.P && console.log("[CFE] oniceconnectionstatechange  state: " + t.iceConnectionState)
	}, !0 === this.P && console.log("[CFE] Created RTCPeerConnnection with config: " + JSON.stringify(this.N) + "option:" + JSON.stringify(this.U)), t
}, H5sConference.prototype.zt = function(t) {
	!0 === this.P && console.log("[CFE] ProcessOffer", t);
	try {
		this.M = this.Mt(), this.g.length = 0;
		var s = this;
		const e = this.Bt.getVideoTracks(),
			i = this.Bt.getAudioTracks();
		e.length > 0 && console.log("[CFE] Using video device:", e[0].label), i.length > 0 && console.log("[CFE] Using audio device:", i[0].label), this.Bt.getTracks()
			.forEach(t => this.M.addTrack(t, this.Bt)), !0 === this.P && console.log("[CFE] createRTCSessionDescription "), this.M.setRemoteDescription(createRTCSessionDescription(t)), this.M.createAnswer(this.O)
			.then(function(t) {
				!0 === s.P && console.log("[CFE] Create answer:" + JSON.stringify(t)), s.M.setLocalDescription(t, function() {
					!0 === s.P && console.log("[CFE] ProcessOffer createAnswer", t);
					var e = {
							type: "CFE_CMD_CALL_ANSWER"
						},
						i = {};
					console.log("[CFE] createAnswer to", s.Z), i.strTo = s.Z, i.msg = t, e.answer = i, s.s.send(JSON.stringify(e))
				}, function() {})
			}, function(t) {
				alert("[CFE ]Create awnser error:" + JSON.stringify(t))
			})
	} catch (t) {
		this.disconnect(), alert("connect error: " + t)
	}
}, H5sConference.prototype.Vt = function(t) {
	!0 === this.P && console.log("[CFE] ProcessAnswer", t);
	try {
		this.M.setRemoteDescription(createRTCSessionDescription(t))
	} catch (t) {
		this.disconnect(), alert("connect error: " + t)
	}
}, H5sConference.prototype.xt = function() {
	!0 === this.P && console.log("[CFE] CreateOffer");
	try {
		this.M = this.Mt(), this.g.length = 0;
		var t = this;
		const s = this.Bt.getVideoTracks(),
			e = this.Bt.getAudioTracks();
		return s.length > 0 && console.log("[CFE] Using video device:", s[0].label), e.length > 0 && console.log("[CFE] Using audio device:", e[0].label), this.Bt.getTracks()
			.forEach(t => this.M.addTrack(t, this.Bt)), void this.M.createOffer(this.O)
			.then(function(s) {
				!0 === t.P && console.log("[CFE] Create answer:" + JSON.stringify(s)), t.M.setLocalDescription(s, function() {
					!0 === t.P && console.log("[CFE] ProcessOffer createAnswer", s);
					var e = s;
					!0 === t.P && console.log("[CFE] createOffer ", JSON.stringify(e));
					var i = {
							type: "CFE_CMD_CALL_OFFER"
						},
						o = {};
					!0 === t.P && console.log("[CFE] createOffer to", t.Z), o.strTo = t.Z, o.msg = e, i.offer = o, t.s.send(JSON.stringify(i))
				}, function() {})
			}, function(t) {
				alert("[CFE ]Create offer error:" + JSON.stringify(t))
			})
	} catch (t) {
		this.disconnect(), alert("connect error: " + t)
	}
}, H5sConference.prototype.Ut = function(t) {
	!0 === this.P && console.log("[CFE] ProcessRemoteIce", t);
	try {
		var s = new RTCIceCandidate({
			sdpMLineIndex: t.sdpMLineIndex,
			candidate: t.candidate
		});
		!0 === this.P && console.log("[CFE] ProcessRemoteIce", s), !0 === this.P && console.log("[CFE] Adding ICE candidate :" + JSON.stringify(s)), this.M.addIceCandidate(s, function() {}, function(t) {
			console.log("[CFE] addIceCandidate error:" + JSON.stringify(t))
		})
	} catch (t) {
		alert("connect ProcessRemoteIce error: " + t)
	}
}, H5sConference.prototype.yt = function(t) {
	!0 === this.P && console.log("[CFE] received ", t.data);
	var s = JSON.parse(t.data);
	if (!0 === this.P && console.log("[CFE] Get Message type ", s.type), "CFE_CMD_INVITE_REQ" !== s.type) {
		if ("CFE_CMD_INVITE_RESP" === s.type) return this.Z = s.inviteResp.strFrom, void this.xt();
		if ("CFE_CMD_CALL_OFFER" !== s.type)
			if ("CFE_CMD_CALL_ANSWER" !== s.type)
				if ("CFE_CMD_REMOTE_ICE" !== s.type) {
					if ("CFE_EVENT_ID_ASSIGN" === s.type) {
						this.Y = s.idAssign.strId, 1 == s.idAssign.bEnableRelay && (this.N.iceServers = s.idAssign.iceServers, this.N.iceTransportPolicy = s.idAssign.iceTransportPolicy, !0 === this.P && console.log("[CFE] Iceserver:", this.N));
						var e = {
							type: "CFE_EVENT_ID_ASSIGN",
							idAssign: {}
						};
						return e.idAssign.strId = s.idAssign.strId, void(void 0 != this.R.callback && this.R.callback(JSON.stringify(e), this.R.userdata))
					}
					void 0 != this.R.callback && this.R.callback(t.data, this.R.userdata)
				} else this.Ut(s.remoteIce.msg);
		else this.Vt(s.answer.msg);
		else this.zt(s.offer.msg)
	}
}, H5sConference.prototype.St = function(t) {
	this.ct.autoplay = !0, this.rt.autoplay = !0;
	var s = "api/v1/h5sconference";
	s = void 0 === this.Y ? this.R.rootpath + s + "?name=" + this.R.user + "&session=" + this.R.session : this.R.rootpath + s + "?name=" + this.R.user + "?id=" + this.Y + "&session=" + this.R.session, !0 === this.P && console.log(s), this.s = this.vt(s), !0 === this.P && console.log("[CFE] setupWebSocket", this.s), this.s.binaryType = "arraybuffer", this.s.wt = this, this.s.onmessage = this.yt.bind(this), this.s.onopen = function() {
		!0 === this.wt.P && console.log("[CFE] wsSocket.onopen", this.wt), this.wt.o = setInterval(this.wt.Ht.bind(this.wt), 1e3), void 0 != this.wt.W && "true" === this.wt.W.autoplay && this.wt.start()
	}, this.s.onclose = function() {
		!0 === this.wt.P && console.log("[CFE] wsSocket.onclose", this.wt), !0 === this.wt.v ? !0 === this.wt.P && console.log("[CFE] wsSocket.onclose disconnect") : this.wt.S = !0, this.wt.Et(this.wt)
	}
}, H5sConference.prototype.Et = function(t) {
	!0 === t.P && console.log("[CFE] CleanupWebSocket", t), clearInterval(t.o)
}, H5sConference.prototype.connect = function() {
	this.St(this.T), this.Tt = setInterval(this.ft.bind(this), 3e3)
}, H5sConference.prototype.call = function(t, s, e, i, o) {
	if (1 != this.X) {
		this.Kt = e, this.Gt = o, this.Qt = i;
		var n = 1280,
			h = 720;
		"QVGA" == i ? (n = 320, h = 240) : "VGA" == i ? (n = 640, h = 480) : "D1" == i ? (n = 720, h = 576) : "720P" == i ? (n = 1280, h = 720) : "1080P" == i ? (n = 1920, h = 1080) : "4K" == i ? (n = 4096, h = 2160) : "8K" == i && (n = 7680, h = 4320);
		try {
			try {
				var c;
				c = 0 != t && {
					deviceId: {
						exact: e
					},
					width: {
						exact: n
					},
					height: {
						exact: h
					}
				};
				var r = this;
				navigator.mediaDevices.getUserMedia({
						audio: {
							deviceId: {
								exact: o
							}
						},
						video: c
					})
					.then(function(e) {
						1 == t && (r.ct.srcObject = e), r.Bt = e;
						var i = {
								type: "CFE_CMD_INVITE_REQ"
							},
							o = {};
						o.strFrom = r.Y, o.strTo = s, i.inviteReq = o, r.s.send(JSON.stringify(i))
					})
					.catch(function(t) {
						var s = "[CFE] getUserMedia failed: " + t.name + " " + t.message;
						alert(s)
					})
			} catch (t) {
				var a = "[CFE] getUserMedia failed: " + err.name + " " + err.message;
				alert(a)
			}
		} catch (t) {
			!0 === this.P && console.log(t)
		}
		this.X = !0
	}
}, H5sConference.prototype.answer = function(t, s, e, i, o) {
	if (1 != this.X) {
		this.Kt = e, this.Gt = o, this.Qt = i;
		var n = 1280,
			h = 720;
		"QVGA" == i ? (n = 320, h = 240) : "VGA" == i ? (n = 640, h = 480) : "D1" == i ? (n = 720, h = 576) : "720P" == i ? (n = 1280, h = 720) : "1080P" == i ? (n = 1920, h = 1080) : "4K" == i ? (n = 4096, h = 2160) : "8K" == i && (n = 7680, h = 4320);
		try {
			try {
				var c;
				c = 0 != t && {
					deviceId: {
						exact: e
					},
					width: {
						exact: n
					},
					height: {
						exact: h
					}
				};
				var r = this;
				navigator.mediaDevices.getUserMedia({
						audio: {
							deviceId: {
								exact: o
							}
						},
						video: c
					})
					.then(function(e) {
						1 == t && (r.ct.srcObject = e), r.Bt = e;
						var i = {
								type: "CFE_CMD_INVITE_RESP"
							},
							o = {};
						o.strFrom = r.Y, o.strTo = s, r.Z = s, i.inviteResp = o, r.s.send(JSON.stringify(i))
					})
					.catch(function(t) {
						var s = "[CFE] getUserMedia failed: " + t.name + " " + t.message;
						alert(s)
					})
			} catch (t) {
				var a = "[CFE] getUserMedia failed: " + err.name + " " + err.message;
				alert(a)
			}
		} catch (t) {
			!0 === this.P && console.log(t)
		}
		this.X = !0
	}
}, H5sConference.prototype.hangup = function() {
	if (0 != this.X) {
		try {
			1 == this.$ && this.st.stop(), 1 == this.tt && this.et.stop()
		} catch (t) {
			alert("stop record error: " + t)
		}
		try {
			var t = {
				cmd: "H5_PAUSE"
			};
			this.s.send(JSON.stringify(t))
		} catch (t) {
			!0 === this.P && console.log(t)
		}
		if (this.ct && (this.ct.src = ""), this.rt && (this.rt.src = ""), this.Bt && (this.Bt = null), this.M) {
			try {
				this.M.close()
			} catch (t) {
				!0 === this.P && console.log("[CFE] close peer connection failed:" + t)
			}
			this.M = null
		}
		this.X = !1
	}
}, H5sConference.prototype.disconnect = function() {
	!0 === this.P && console.log("[CFE] disconnect", this), this.v = !0, clearInterval(this.Tt), this.hangup(), null != this.s && (this.s.close(), this.s = null), !0 === this.P && console.log("[CFE] disconnect", this)
}, H5sRTCPush.prototype.ft = function() {
	!0 === this.S && (!0 === this.P && console.log("[PUSH] Reconnect..."), this.St(this.dt), this.S = !1)
}, H5sRTCPush.prototype.vt = function(t) {
	var s;
	!0 === this.P && console.log("[PUSH] H5SWebSocketClient");
	try {
		"http:" == this.R.protocol && (s = "undefined" != typeof MozWebSocket ? new MozWebSocket("ws://" + this.R.host + t) : new WebSocket("ws://" + this.R.host + t)), "https:" == this.R.protocol && (!0 === this.P && console.log(this.R.host), s = "undefined" != typeof MozWebSocket ? new MozWebSocket("wss://" + this.R.host + t) : new WebSocket("wss://" + this.R.host + t)), !0 === this.P && console.log(this.R.host)
	} catch (t) {
		return void alert("WebSocketClient error")
	}
	return s
}, H5sRTCPush.prototype.Ht = function() {
	try {
		var t = {
			type: "keepalive"
		};
		this.s.send(JSON.stringify(t))
	} catch (t) {
		!0 === this.P && console.log(t)
	}
}, H5sRTCPush.prototype.It = function(t) {
	if (t.candidate) {
		var s;
		!0 === this.P && console.log("[PUSH] onIceCandidate currentice", t.candidate), s = t.candidate, !0 === this.P && console.log("[PUSH] onIceCandidate currentice", JSON.stringify(s));
		var e = JSON.parse(JSON.stringify(s));
		e.type = "remoteice", !0 === this.P && console.log("[PUSH] onIceCandidate currentice new", JSON.stringify(e)), this.s.send(JSON.stringify(e))
	} else !0 === this.P && console.log("End of candidates.")
}, H5sRTCPush.prototype.At = function(t) {
	!0 === this.P && console.log("[PUSH] Remote track added:" + JSON.stringify(t)), t.Lt ? t.Lt[0] : t.stream
}, H5sRTCPush.prototype.Mt = function() {
	!0 === this.P && console.log("[PUSH] createPeerConnection  config: " + JSON.stringify(this.N) + " option:" + JSON.stringify(this.U));
	var t = new RTCPeerConnection(this.N, this.U),
		s = this;
	return t.onicecandidate = function(t) {
		s.It.call(s, t)
	}, void 0 !== t.ontrack ? t.ontrack = function(t) {
		s.At.call(s, t)
	} : t.onaddstream = function(t) {
		s.At.call(s, t)
	}, t.oniceconnectionstatechange = function(e) {
		!0 === s.P && console.log("[PUSH] oniceconnectionstatechange  state: " + t.iceConnectionState)
	}, !0 === this.P && console.log("[PUSH] Created RTCPeerConnnection with config: " + JSON.stringify(this.N) + "option:" + JSON.stringify(this.U)), t
}, H5sRTCPush.prototype.jt = function(t, s) {
	if (("chrome" === adapter.browserDetails.browser || "safari" === adapter.browserDetails.browser || "firefox" === adapter.browserDetails.browser && adapter.browserDetails.version >= 64) && "RTCRtpSender" in window && "setParameters" in window.RTCRtpSender.prototype) {
		const e = t.getSenders();
		for (let t = 0; t !== e.length; ++t) {
			const i = e[t];
			if ("video" == i.track.kind) {
				const t = i.getParameters();
				t.encodings || (t.encodings = [{}]), t.encodings[0].maxBitrate = 1e3 * s, i.setParameters(t)
					.then(() => {})
					.catch(t => console.error(t))
			}
		}
	}
}, H5sRTCPush.prototype.xt = function() {
	!0 === this.P && console.log("[PUSH] CreateOffer");
	try {
		this.M = this.Mt(), this.g.length = 0;
		var t = this;
		const i = this.Bt.getVideoTracks(),
			o = this.Bt.getAudioTracks();
		if (i.length > 0 && console.log("[PUSH] Using video device:", i[0].label), o.length > 0 && console.log("[PUSH] Using audio device:", o[0].label), this.Bt.getTracks()
			.forEach(t => this.M.addTrack(t, this.Bt)), window.RTCRtpTransceiver && "setCodecPreferences" in window.RTCRtpTransceiver.prototype) {
			var s = "video/H264";
			"VP9" == this.qt ? s = "video/VP9" : "H264" == this.qt && (s = "video/H264");
			const i = window.RTCRtpSender.getCapabilities("video")
				.codecs;
			var e = [];
			for (let t = 0; t !== i.length; ++t) {
				const o = i[t];
				[s].includes(o.mimeType) && e.push(o)
			}!0 === t.P && console.log("[PUSH] Select codec:", e), this.M.getTransceivers()
				.find(t => t.sender && t.sender.track === this.Bt.getVideoTracks()[0])
				.setCodecPreferences(e)
		}
		return void this.M.createOffer(this.O)
			.then(function(s) {
				!0 === t.P && console.log("[PUSH] Create offer:" + JSON.stringify(s)), t.M.setLocalDescription(s, function() {
					var e = s;
					t.s.send(JSON.stringify(e))
				}, function() {})
			}, function(t) {
				alert("[PUSH ]Create offer error:" + JSON.stringify(t))
			})
	} catch (t) {
		this.disconnect(), alert("connect error: " + t)
	}
}, H5sRTCPush.prototype.Vt = function(t) {
	!0 === this.P && console.log("[PUSH] ProcessAnswer", t);
	try {
		this.M.setRemoteDescription(createRTCSessionDescription(t))
	} catch (t) {
		this.disconnect(), alert("connect error: " + t)
	}
	this.jt(this.M, this.Xt)
}, H5sRTCPush.prototype.Ut = function(t) {
	!0 === this.P && console.log("[PUSH] ProcessRemoteIce", t);
	try {
		var s = new RTCIceCandidate({
			sdpMid: t.sdpMid,
			sdpMLineIndex: t.sdpMLineIndex,
			candidate: t.candidate
		});
		!0 === this.P && console.log("[PUSH] ProcessRemoteIce", s), !0 === this.P && console.log("[PUSH] Adding ICE candidate :" + JSON.stringify(s)), this.M.addIceCandidate(s, function() {}, function(t) {
			console.log("[PUSH] addIceCandidate error:" + JSON.stringify(t)), console.log(t)
		})
	} catch (t) {
		alert("connect ProcessRemoteIce error: " + t)
	}
}, H5sRTCPush.prototype.yt = function(t) {
	t.data, ArrayBuffer, t.data, !0 === this.P && console.log("[PUSH] RTC received ", t.data);
	var s = JSON.parse(t.data);
	return !0 === this.P && console.log("[PUSH] Get Message type ", s.type), "iceserver" === s.type ? (!0 === this.P && console.log("[PUSH] Process Message type ", s.type), this.N.iceServers = s.iceServers, !0 === this.P && console.log("[PUSH] Iceserver:", this.N), void this.xt()) : "answer" === s.type ? (!0 === this.P && console.log("[PUSH] Process Message type ", s.type), void this.Vt(s)) : "remoteice" === s.type ? (!0 === this.P && console.log("[PUSH] Process Message type ", s.type), void this.Ut(s)) : void(void 0 != this.R.callback && this.R.callback(t.data, this.R.userdata))
}, H5sRTCPush.prototype.St = function(t) {
	this.video.autoplay = !0;
	var s = "api/v1/h5srtcpushapi";
	s = this.R.rootpath + s + "?token=" + t + "&type=" + this.R.type + "&audio=" + this.R.audio + "&session=" + this.R.session, !0 === this.P && console.log(s), this.s = this.vt(s), !0 === this.P && console.log("[PUSH] setupWebSocket", this.s), this.s.binaryType = "arraybuffer", this.s.wt = this, this.s.onmessage = this.yt.bind(this), this.s.onopen = function() {
		!0 === this.wt.P && console.log("[PUSH] wsSocket.onopen", this.wt);
		var t = {
			type: "open"
		};
		this.wt.s.send(JSON.stringify(t)), this.wt.o = setInterval(this.wt.Ht.bind(this.wt), 1e3), void 0 != this.wt.W && "true" === this.wt.W.autoplay && this.wt.start()
	}, this.s.onclose = function() {
		!0 === this.P && console.log("[PUSH] wsSocket.onclose", this.wt), !0 === this.wt.v ? !0 === this.wt.P && console.log("[PUSH] wsSocket.onclose disconnect") : this.wt.S = !0, this.wt.Et(this.wt)
	}
}, H5sRTCPush.prototype.Et = function(t) {
	!0 === t.P && console.log("[PUSH] CleanupWebSocket", t), clearInterval(t.o)
}, H5sRTCPush.prototype.connect = function(t, s, e, i, o, n) {
	this.Kt = t, this.qt = s, this.Xt = e, this.Qt = i, this.Gt = o, !0 === this.P && console.log("[PUSH] videoin:", t, "codec:", s, "bitrate:", e, "resolution:", i, "audioin:", o);
	var h, c = 1280,
		r = 720;
	"QVGA" == i ? (c = 320, r = 240) : "VGA" == i ? (c = 640, r = 480) : "D1" == i ? (c = 720, r = 576) : "720P" == i ? (c = 1280, r = 720) : "1080P" == i ? (c = 1920, r = 1080) : "4K" == i ? (c = 4096, r = 2160) : "8K" == i && (c = 7680, r = 4320);
	var a = "",
		l = !1;
	void 0 !== this.R.facingmode && (a = this.R.facingmode, !0 === this.P && console.log("[PUSH] facing mode:", a), l = !0), h = "true" == this.R.audio && {
		deviceId: {
			exact: o
		}
	};
	try {
		const s = {
			audio: h,
			video: l ? {
				facingMode: {
					exact: a
				},
				width: {
					exact: c
				},
				height: {
					exact: r
				}
			} : {
				deviceId: {
					exact: t
				},
				width: {
					exact: c
				},
				height: {
					exact: r
				}
			}
		};
		try {
			var d = this;
			0 == n ? navigator.mediaDevices.getUserMedia(s)
				.then(function(t) {
					d.ut.srcObject = t, d.Bt = t, d.St(d.dt)
				})
				.catch(function(t) {
					var s = "[PUSH] getUserMedia failed: " + t.name + " " + t.message;
					alert(s)
				}) : navigator.mediaDevices.getDisplayMedia({
					video: !0
				})
				.then(function(t) {
					d.ut.srcObject = t, d.Bt = t, d.St(d.dt)
				})
				.catch(function(t) {
					alert("[PUSH] getUserMedia failed:", t.name + ": " + t.message)
				})
		} catch (t) {
			var u = "[PUSH] getUserMedia failed: " + err.name + " " + err.message;
			return void alert(u)
		}
	} catch (t) {
		return void(!0 === this.P && console.log(t))
	}
}, H5sRTCPush.prototype.send = function(t, s) {
	var e = {
		type: "message"
	};
	e.user = this.dt, e.token = t, e.msg = s, this.s.send(JSON.stringify(e))
}, H5sRTCPush.prototype.disconnect = function() {
	if (!0 === this.P && console.log("[PUSH] disconnect", this), this.v = !0, clearInterval(this.Tt), null != this.s && (this.s.close(), this.s = null), this.ut && (this.ut.src = ""), this.M) {
		try {
			this.M.close()
		} catch (t) {
			!0 === this.P && console.log("[PUSH] close peer connection failed:" + t)
		}
		this.M = null
	}!0 === this.P && console.log("[PUSH] disconnect", this)
};