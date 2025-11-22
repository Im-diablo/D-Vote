let CometChat: any
let isInitialized = false

const loadCometChat = async () => {
  if (typeof window !== 'undefined' && !CometChat) {
    try {
      const cometChatModule = await import('@cometchat-pro/chat')
      CometChat = cometChatModule.CometChat
      console.log('CometChat Loaded...')
      return CometChat
    } catch (error) {
      console.error('Failed to load CometChat:', error)
      return null
    }
  }
  return CometChat
}

const CONSTANTS = {
  APP_ID: process.env.NEXT_PUBLIC_COMET_CHAT_APP_ID,
  REGION: process.env.NEXT_PUBLIC_COMET_CHAT_REGION,
  Auth_Key: process.env.NEXT_PUBLIC_COMET_CHAT_AUTH_KEY,
}

const initCometChat = async () => {
  try {
    const chat = await loadCometChat()
    if (!chat) return false
    
    const appID = CONSTANTS.APP_ID
    const region = CONSTANTS.REGION

    if (!appID || !region) {
      console.warn('CometChat credentials missing in .env file')
      return false
    }

    const appSetting = new chat.AppSettingsBuilder()
      .subscribePresenceForAllUsers()
      .setRegion(region)
      .autoEstablishSocketConnection(true)
      .build()

    await chat.init(appID, appSetting)
    console.log('CometChat initialization completed successfully')
    isInitialized = true
    return true
  } catch (error) {
    console.warn('CometChat initialization failed:', error)
    return false
  }
}

const loginWithCometChat = async (UID: string) => {
  const chat = await loadCometChat()
  if (!chat) {
    throw new Error('CometChat not available')
  }
  
  const authKey = CONSTANTS.Auth_Key
  if (!authKey) {
    throw new Error('CometChat auth key not configured')
  }

  return new Promise((resolve, reject) => {
    chat.login(UID, authKey)
      .then((user: any) => resolve(user))
      .catch((error: any) => reject(error))
  })
}

const signUpWithCometChat = async (UID: string) => {
  const chat = await loadCometChat()
  if (!chat) {
    throw new Error('CometChat not available')
  }
  
  const authKey = CONSTANTS.Auth_Key
  if (!authKey) {
    throw new Error('CometChat auth key not configured')
  }
  
  const user = new chat.User(UID)
  user.setName(UID)
  
  return new Promise((resolve, reject) => {
    chat.createUser(user, authKey)
      .then((user: any) => resolve(user))
      .catch((error: any) => reject(error))
  })
}

const logOutWithCometChat = async () => {
  const chat = await loadCometChat()
  if (!chat) {
    throw new Error('CometChat not available')
  }
  
  return new Promise((resolve, reject) => {
    chat.logout()
      .then(() => resolve(null))
      .catch((error: any) => reject(error))
  })
}

const checkAuthState = async () => {
  const chat = await loadCometChat()
  if (!chat) {
    return null
  }
  
  return new Promise((resolve, reject) => {
    chat.getLoggedinUser()
      .then((user: any) => resolve(user))
      .catch((error: any) => reject(error))
  })
}

const createNewGroup = async (GUID: string, groupName: string) => {
  const chat = await loadCometChat()
  if (!chat) {
    throw new Error('CometChat not available')
  }
  
  const groupType = chat.GROUP_TYPE.PUBLIC
  const group = new chat.Group(GUID, groupName, groupType, '')

  return new Promise((resolve, reject) => {
    chat.createGroup(group)
      .then((group: any) => {
        // Mark as joined since creator automatically joins
        group.hasJoined = true
        resolve(group)
      })
      .catch(async (error: any) => {
        // If the group already exists, try to join it instead
        if (error && (error.code === 'ERR_GROUP_ALREADY_EXISTS' || /already exists/i.test(error?.message || ''))) {
          try {
            const joinedGroup = await joinGroup(GUID)
            return resolve(joinedGroup)
          } catch (e) {
            return reject(error)
          }
        }
        return reject(error)
      })
  })
}

const getGroup = async (GUID: string) => {
  try {
    const chat = await loadCometChat()
    if (!chat) {
      console.warn('CometChat not available')
      return null
    }
    
    return new Promise((resolve, reject) => {
      chat.getGroup(GUID)
        .then((group: any) => {
          // Check if current user is a member
          if (group && group.membersCount > 0) {
            group.hasJoined = true
          }
          resolve(group)
        })
        .catch((error: any) => {
          console.warn('Group not found or CometChat error:', error)
          resolve(null)
        })
    })
  } catch (error) {
    console.warn('CometChat getGroup error:', error)
    return null
  }
}

const joinGroup = async (GUID: string) => {
  const chat = await loadCometChat()
  if (!chat) {
    throw new Error('CometChat not available')
  }
  
  const groupType = chat.GROUP_TYPE.PUBLIC

  return new Promise((resolve, reject) => {
    chat.joinGroup(GUID, groupType, '')
      .then((group: any) => {
        // Mark as joined
        group.hasJoined = true
        resolve(group)
      })
      .catch(async (error: any) => {
        // If user already joined the group, treat as success and return the group info
        if (error && (error.code === 'ERR_ALREADY_JOINED' || /already joined/i.test(error?.message || ''))) {
          try {
            const existing = await getGroup(GUID)
            if (existing) {
              existing.hasJoined = true
            }
            return resolve(existing)
          } catch (e) {
            // If fetching group fails, still resolve to avoid blocking caller
            return resolve({ guid: GUID, hasJoined: true })
          }
        }
        return reject(error)
      })
  })
}

const getMessages = async (GUID: string) => {
  const chat = await loadCometChat()
  if (!chat) {
    throw new Error('CometChat not available')
  }
  
  const limit = 30
  const messagesRequest = new chat.MessagesRequestBuilder()
    .setGUID(GUID)
    .setLimit(limit)
    .build()

  return new Promise((resolve, reject) => {
    messagesRequest
      .fetchPrevious()
      .then((messages: any[]) => resolve(messages.filter((msg) => msg.type === 'text')))
      .catch((error: any) => reject(error))
  })
}

const sendMessage = async (receiverID: string, messageText: string) => {
  const chat = await loadCometChat()
  if (!chat) {
    throw new Error('CometChat not available')
  }
  
  const receiverType = chat.RECEIVER_TYPE.GROUP
  const textMessage = new chat.TextMessage(receiverID, messageText, receiverType)
  
  return new Promise((resolve, reject) => {
    chat.sendMessage(textMessage)
      .then((message: any) => resolve(message))
      .catch(async (error: any) => {
        // If user is not a member, try to join the group first
        if (error && error.code === 'ERR_NOT_A_MEMBER') {
          try {
            await joinGroup(receiverID)
            // Retry sending message after joining
            const retryMessage = new chat.TextMessage(receiverID, messageText, receiverType)
            chat.sendMessage(retryMessage)
              .then((message: any) => resolve(message))
              .catch((retryError: any) => {
                // If retry fails because user is already joined (race), attempt one more fetch/send
                if (retryError && (retryError.code === 'ERR_ALREADY_JOINED' || /already joined/i.test(retryError?.message || ''))) {
                  // Best-effort: chain joinGroup and another send without using await in this scope
                  joinGroup(receiverID)
                    .then(() => {
                      chat.sendMessage(new chat.TextMessage(receiverID, messageText, receiverType))
                        .then((m: any) => resolve(m))
                        .catch((finalErr: any) => reject(finalErr))
                    })
                    .catch(() => reject(retryError))
                } else {
                  reject(retryError)
                }
              })
          } catch (joinError) {
            reject(error)
          }
        } else if (error && (error.code === 'ERR_ALREADY_JOINED' || /already joined/i.test(error?.message || ''))) {
          // If send fails because user is already joined (edge-case), try to resend once
          try {
            const retryMessage = new chat.TextMessage(receiverID, messageText, receiverType)
            chat.sendMessage(retryMessage)
              .then((message: any) => resolve(message))
              .catch((finalErr: any) => reject(finalErr))
          } catch (e) {
            reject(error)
          }
        } else {
          reject(error)
        }
      })
  })
}

const listenForMessage = async (listenerID: string) => {
  const chat = await loadCometChat()
  if (!chat) {
    throw new Error('CometChat not available')
  }
  
  return new Promise((resolve) => {
    chat.addMessageListener(
      listenerID,
      new chat.MessageListener({
        onTextMessageReceived: (message: any) => resolve(message),
      })
    )
  })
}

// Add a persistent listener that calls the provided callback for each incoming message
const addMessageListener = async (listenerID: string, onMessage: (message: any) => void) => {
  try {
    const chat = await loadCometChat()
    if (!chat) {
      return false
    }
    
    chat.addMessageListener(
      listenerID,
      new chat.MessageListener({
        onTextMessageReceived: (message: any) => onMessage(message),
      })
    )
    return true
  } catch (error) {
    console.warn('Failed to add message listener:', error)
    return false
  }
}

const removeMessageListener = async (listenerID: string) => {
  try {
    const chat = await loadCometChat()
    if (!chat) {
      return false
    }
    
    chat.removeMessageListener(listenerID)
    return true
  } catch (error) {
    console.warn('Failed to remove message listener:', error)
    return false
  }
}

// Check if group exists and auto-join if user is logged in
const checkAndJoinPollGroup = async (pollId: number, pollTitle: string) => {
  try {
    const GUID = `guid_${pollId}`
    
    // Check if user is logged in to CometChat
    const currentUser = await checkAuthState()
    if (!currentUser) {
      return null
    }
    
    // Try to get existing group
    const existingGroup = await getGroup(GUID)
    
    if (existingGroup) {
      // Group exists, try to join it
      try {
        const joinedGroup = await joinGroup(GUID)
        return joinedGroup
      } catch (error) {
        // If already joined, return the existing group
        if (error && (error.code === 'ERR_ALREADY_JOINED' || /already joined/i.test(error?.message || ''))) {
          existingGroup.hasJoined = true
          return existingGroup
        }
        console.warn('Failed to join existing group:', error)
        return existingGroup
      }
    }
    
    return null
  } catch (error) {
    console.warn('Error checking poll group:', error)
    return null
  }
}

export {
  initCometChat,
  loginWithCometChat,
  signUpWithCometChat,
  logOutWithCometChat,
  checkAuthState,
  createNewGroup,
  getGroup,
  getMessages,
  joinGroup,
  sendMessage,
  listenForMessage,
  addMessageListener,
  removeMessageListener,
  checkAndJoinPollGroup,
}
