import express from 'express'
import http, { Server } from 'http'
import { Server as SocketIOServer, Socket } from 'socket.io'
import { loginSchema, AckResponse, chatSchema } from './Schema'

const app = express()
const server = http.createServer(app)
const io = new SocketIOServer(server)
const onlineUser = new Map()

server.listen(3003, () => {
  console.log('http://localhost:3003')
})

function broadcastOnlineUsers() {
  const onlineList = Array.from(onlineUser, ([key, value]) => ({ username: key, id: value }))
  io.emit('online-user', onlineList)
}

function loginCheck(data: unknown, socket: Socket, ack: (res: AckResponse) => void) {
  console.log('接收登录事件')
  const res = loginSchema.safeParse(data)
  if (!res.success) {
    ack({ ok: false, msg: '格式错误' })
    return
  }
  const { username } = res.data
  if (onlineUser.has(username)) {
    ack({ ok: false, msg: '用户名已被使用,请重新输入' })
    return
  }
  ack({ ok: true, msg: '连接成功', username })
  onlineUser.set(username, socket.id)
  socket.data.username = username
  socket.join('public')
  broadcastOnlineUsers()
  socket.join
}
function chat(data: unknown, socket: Socket, ack: (res: AckResponse) => void) {
  console.log('接收send-msg', data)
  const res = chatSchema.safeParse(data)
  if (!res.success) {
    console.log('消息发送验证失败', res.error)
    ack({ ok: false, msg: '消息发送失败' })
    return
  }
  const { content, type } = res.data
  ack({ ok: true, msg: '消息发送成功' })
  io.to('public').emit('chat-msg', { type, content, username: socket.data.username, time: Date.now() })
}

io.on('connection', (socket: Socket) => {
  console.log('用户连接:', socket.id)
  socket.on('user-login', (data: unknown, ack: (res: AckResponse) => void) =>
    loginCheck(data, socket, ack),
  )
  socket.on('disconnect', () => {
    if (socket.data.username) {
      console.log(`用户${socket.data.username} 断开连接`)
      onlineUser.delete(socket.data.username)
      broadcastOnlineUsers()
    }
  })
  socket.on('send-msg', (data: unknown, ack: (res: AckResponse) => void) => chat(data, socket, ack))
})
