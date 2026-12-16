import type {
  JsonPlaceholderComment,
  JsonPlaceholderPost,
  JsonPlaceholderUser,
} from "@/lib/jsonplaceholder"

const skillSets = [
  { teaches: ["Английский", "Французский"], wants: ["Python", "Программирование"] },
  { teaches: ["JavaScript", "React"], wants: ["Гитара", "Музыка"] },
  { teaches: ["Figma", "UI/UX"], wants: ["Английский", "Маркетинг"] },
  { teaches: ["Математика", "Физика"], wants: ["Дизайн", "Фотография"] },
  { teaches: ["Excel", "Финансы"], wants: ["Python", "SQL"] },
  { teaches: ["Гитара", "Вокал"], wants: ["Программирование", "Английский"] },
]

export type MarketplaceUser = {
  id: number
  name: string
  email: string
  faculty: string
  course: number
  teaches: string[]
  wants: string[]
  rating: number
  reviews: number
  coins: number
  avatar: string
  bio: string
}

export function toMarketplaceUser(user: JsonPlaceholderUser): MarketplaceUser {
  const skills = skillSets[(user.id - 1) % skillSets.length]

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    faculty: user.company.name,
    course: ((user.id - 1) % 4) + 1,
    teaches: skills.teaches,
    wants: skills.wants,
    rating: Number((4.5 + (user.id % 6) / 10).toFixed(1)),
    reviews: user.id * 2,
    coins: user.id * 20,
    avatar: user.name.charAt(0).toUpperCase(),
    bio: `${user.company.catchPhrase} — ${user.address.city}`,
  }
}

export type MatchSuggestion = {
  id: number
  requester: MarketplaceUser
  needs: string
  description: string
  rewardType: "skill" | "coins"
  rewardDescription: string
  rewardDetails: string
  coins: number
  match: number
}

export function toMatchSuggestion(
  post: JsonPlaceholderPost,
  user: JsonPlaceholderUser,
): MatchSuggestion {
  const requester = toMarketplaceUser(user)
  const rewardType = post.id % 2 === 0 ? "coins" : "skill"

  return {
    id: post.id,
    requester,
    needs: requester.wants[0],
    description: post.body,
    rewardType,
    rewardDescription:
      rewardType === "coins"
        ? `Заработай ${30 + (post.id % 3) * 10} монет`
        : `${requester.name} научит тебя ${requester.teaches[0]}`,
    rewardDetails: post.title,
    coins: 30 + (post.id % 3) * 10,
    match: 80 + (post.id % 20),
  }
}

export type ChatSummary = {
  id: number
  name: string
  avatar: string
  lastMessage: string
  time: string
  unread: number
  skill: string
  status: "active" | "completed" | "pending"
}

export function toChatSummary(
  post: JsonPlaceholderPost,
  user: JsonPlaceholderUser,
  comment?: JsonPlaceholderComment,
): ChatSummary {
  const profile = toMarketplaceUser(user)

  return {
    id: post.id,
    name: profile.name,
    avatar: profile.avatar,
    lastMessage: comment?.body ?? post.body,
    time: "Демо",
    unread: post.id % 3 === 0 ? 2 : 0,
    skill: `${profile.teaches[0]} / ${profile.wants[0]}`,
    status: post.id % 4 === 0 ? "pending" : post.id % 2 === 0 ? "completed" : "active",
  }
}

export type ChatMessage = {
  id: number
  text: string
  sent: boolean
  time: string
}

export function toChatMessage(
  comment: JsonPlaceholderComment,
  index: number,
): ChatMessage {
  return {
    id: comment.id,
    text: comment.body,
    sent: index % 2 === 1,
    time: `Демо ${index + 1}`,
  }
}

export type UserReview = {
  author: string
  text: string
  rating: number
}

export function toUserReview(
  comment: JsonPlaceholderComment,
  index: number,
): UserReview {
  return {
    author: comment.name,
    text: comment.body,
    rating: index % 4 === 0 ? 4 : 5,
  }
}
