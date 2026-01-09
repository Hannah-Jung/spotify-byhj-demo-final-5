import axios from "axios"
import { SPOTIFY_BASE_URL } from "../configs/commonConfig"
import type { SearchResponse } from "../models/search"
import { SEARCH_TYPE } from "../models/search"

export const getHomeTracks = async (clientCredentialToken: string): Promise<SearchResponse> => {
  try {
    const searchParams = new URLSearchParams()
    searchParams.append("q", "*")
    searchParams.append("type", SEARCH_TYPE.Track)
    searchParams.append("limit", "6")
    const response = await axios.get(`${SPOTIFY_BASE_URL}/search?${searchParams.toString()}`, {
      headers: {
        Authorization: `Bearer ${clientCredentialToken}`,
        "Content-Type": "application/json",
      }
    })
    return response.data
  } catch (error) {
    throw new Error("Failed to fetch tracks")
  }
}

export const getHomeAlbums = async (clientCredentialToken: string): Promise<SearchResponse> => {
  try {
    const searchParams = new URLSearchParams()
    searchParams.append("q", "*")
    searchParams.append("type", SEARCH_TYPE.Album)
    searchParams.append("limit", "6")
    const response = await axios.get(`${SPOTIFY_BASE_URL}/search?${searchParams.toString()}`, {
      headers: {
        Authorization: `Bearer ${clientCredentialToken}`,
        "Content-Type": "application/json",
      }
    })
    return response.data
  } catch (error) {
    throw new Error("Failed to fetch albums")
  }
}

export const getHomeArtists = async (clientCredentialToken: string): Promise<SearchResponse> => {
  try {
    const searchParams = new URLSearchParams()
    searchParams.append("q", "*")
    searchParams.append("type", SEARCH_TYPE.Artist)
    searchParams.append("limit", "6")
    const response = await axios.get(`${SPOTIFY_BASE_URL}/search?${searchParams.toString()}`, {
      headers: {
        Authorization: `Bearer ${clientCredentialToken}`,
        "Content-Type": "application/json",
      }
    })
    return response.data
  } catch (error) {
    throw new Error("Failed to fetch artists")
  }
}

export const getHomePlaylists = async (clientCredentialToken: string): Promise<SearchResponse> => {
  try {
    const searchParams = new URLSearchParams()
    searchParams.append("q", "*")
    searchParams.append("type", SEARCH_TYPE.Playlist)
    searchParams.append("limit", "6")
    const response = await axios.get(`${SPOTIFY_BASE_URL}/search?${searchParams.toString()}`, {
      headers: {
        Authorization: `Bearer ${clientCredentialToken}`,
        "Content-Type": "application/json",
      }
    })
    return response.data
  } catch (error) {
    throw new Error("Failed to fetch playlists")
  }
}

export const getHomeShows = async (clientCredentialToken: string): Promise<SearchResponse> => {
  try {
    const searchParams = new URLSearchParams()
    searchParams.append("q", "*")
    searchParams.append("type", SEARCH_TYPE.Show)
    searchParams.append("limit", "6")
    const response = await axios.get(`${SPOTIFY_BASE_URL}/search?${searchParams.toString()}`, {
      headers: {
        Authorization: `Bearer ${clientCredentialToken}`,
        "Content-Type": "application/json",
      }
    })
    return response.data
  } catch (error) {
    throw new Error("Failed to fetch shows")
  }
}

export const getHomeEpisodes = async (clientCredentialToken: string): Promise<SearchResponse> => {
  try {
    const searchParams = new URLSearchParams()
    searchParams.append("q", "*")
    searchParams.append("type", SEARCH_TYPE.Episode)
    searchParams.append("limit", "6")
    const response = await axios.get(`${SPOTIFY_BASE_URL}/search?${searchParams.toString()}`, {
      headers: {
        Authorization: `Bearer ${clientCredentialToken}`,
        "Content-Type": "application/json",
      }
    })
    return response.data
  } catch (error) {
    throw new Error("Failed to fetch episodes")
  }
}

export const getHomeAudiobooks = async (clientCredentialToken: string): Promise<SearchResponse> => {
  try {
    const searchParams = new URLSearchParams()
    searchParams.append("q", "*")
    searchParams.append("type", SEARCH_TYPE.AudioBook)
    searchParams.append("limit", "6")
    const response = await axios.get(`${SPOTIFY_BASE_URL}/search?${searchParams.toString()}`, {
      headers: {
        Authorization: `Bearer ${clientCredentialToken}`,
        "Content-Type": "application/json",
      }
    })
    return response.data
  } catch (error) {
    throw new Error("Failed to fetch audiobooks")
  }
}