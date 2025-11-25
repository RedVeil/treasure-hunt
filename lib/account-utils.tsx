async function getAccount(userName: string): Promise<{ id: number, user_name: string } | undefined> {
  try {
    const { success, data } = await (await fetch(`/api/supabase/get?table=users&column=user_name&value=${userName}`)).json()
    return data.length > 0 ? data[0] : undefined
  } catch (error) {
    return undefined
  }
}

async function createAccount(userName: string): Promise<{ id: number, user_name: string }> {
  const { success, data } = await (await fetch(`/api/supabase/post?table=users&keys=user_name&values=${userName}`, { method: "POST" })).json()
  console.log(["POST", data])
  return data[0]
}

export async function fetchOrCreateAccount(userName: string): Promise<{ id: number, user_name: string }> {
  const fetchedAccount = await getAccount(userName)
  if (fetchedAccount) {
    return fetchedAccount
  } else {
    return createAccount(userName)
  }
}