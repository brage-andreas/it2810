import type { GraphQLResolveInfo } from 'graphql';
import type { Artist as ArtistModel } from '../../modules/artist/artist-types';
import type { Review as ReviewModel } from '../../modules/review/review-types';
import type { Song as SongModel } from '../../modules/song/song-types';
import type { User as UserModel } from '../../modules/user/user-types';
import type { Ctx } from '../../modules/core';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type Omit<T, K extends keyof T> = Pick<T, Exclude<keyof T, K>>;
export type RequireFields<T, K extends keyof T> = Omit<T, K> & { [P in K]-?: NonNullable<T[P]> };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
};

export type AggregatedStatistics = {
  __typename?: 'AggregatedStatistics';
  communityStats: Statistics;
  userStats?: Maybe<Statistics>;
};

export type Artist = {
  __typename?: 'Artist';
  averageRating?: Maybe<Scalars['Float']['output']>;
  createdAt: Scalars['String']['output'];
  genres: Array<Scalars['String']['output']>;
  id: Scalars['String']['output'];
  imageUrl: Scalars['String']['output'];
  name: Scalars['String']['output'];
  popularity: Scalars['Int']['output'];
  songCount: Scalars['Int']['output'];
};

export type ArtistConnection = {
  __typename?: 'ArtistConnection';
  nodes: Array<Artist>;
  pageInfo: PageInfo;
};

export type ArtistWriteInput = {
  genres: Array<Scalars['String']['input']>;
  id: Scalars['String']['input'];
  imageUrl: Scalars['String']['input'];
  name: Scalars['String']['input'];
  popularity: Scalars['Int']['input'];
};

export type ArtistsQueryInput = {
  hasFavoritedSong?: InputMaybe<Scalars['Boolean']['input']>;
  orderBy?: InputMaybe<Scalars['String']['input']>;
  orderDirection?: InputMaybe<Scalars['String']['input']>;
  searchTerm?: InputMaybe<Scalars['String']['input']>;
  songSearchTerm?: InputMaybe<Scalars['String']['input']>;
};

export type BaseSong = Track & {
  __typename?: 'BaseSong';
  artists: Array<Artist>;
  createdAt: Scalars['String']['output'];
  id: Scalars['String']['output'];
  imageUrl: Scalars['String']['output'];
  popularity: Scalars['Int']['output'];
  previewUrl?: Maybe<Scalars['String']['output']>;
  releasedAt: Scalars['String']['output'];
  title: Scalars['String']['output'];
};

export type CreateReviewInput = {
  data: ReviewWriteInput;
  songId: Scalars['ID']['input'];
};

export type CreateSongInput = {
  artists: Array<ArtistWriteInput>;
  data: SongWriteInput;
  id: Scalars['ID']['input'];
};

export type CreateUserInput = {
  displayName: Scalars['String']['input'];
  password: Scalars['String']['input'];
  username: Scalars['String']['input'];
};

export type LoginInput = {
  password: Scalars['String']['input'];
  username: Scalars['String']['input'];
};

export type Mutation = {
  __typename?: 'Mutation';
  createReview: Review;
  createSong: BaseSong;
  login: UserWithFavorites;
  logout: Scalars['Boolean']['output'];
  register: User;
  setSongFavorite: Scalars['Boolean']['output'];
  updateReview: Review;
};


export type MutationCreateReviewArgs = {
  input: CreateReviewInput;
};


export type MutationCreateSongArgs = {
  input: CreateSongInput;
};


export type MutationLoginArgs = {
  input: LoginInput;
};


export type MutationRegisterArgs = {
  input: CreateUserInput;
};


export type MutationSetSongFavoriteArgs = {
  input: SetSongFavoriteInput;
};


export type MutationUpdateReviewArgs = {
  input: UpdateReviewInput;
};

export type PageInfo = {
  __typename?: 'PageInfo';
  endCursor?: Maybe<Scalars['String']['output']>;
  hasNextPage: Scalars['Boolean']['output'];
};

export type Query = {
  __typename?: 'Query';
  artist?: Maybe<Artist>;
  artists: ArtistConnection;
  averageRating?: Maybe<Scalars['Float']['output']>;
  me?: Maybe<UserWithFavorites>;
  myReview?: Maybe<Review>;
  reviews: ReviewConnection;
  song?: Maybe<Song>;
  songs: SongConnection;
  spotifyTrack?: Maybe<BaseSong>;
  statistics: AggregatedStatistics;
  user?: Maybe<User>;
  usernameExists: Scalars['Boolean']['output'];
  users: UserConnection;
};


export type QueryArtistArgs = {
  id: Scalars['ID']['input'];
};


export type QueryArtistsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  input?: InputMaybe<ArtistsQueryInput>;
};


export type QueryAverageRatingArgs = {
  songId: Scalars['ID']['input'];
};


export type QueryMyReviewArgs = {
  input: Scalars['ID']['input'];
};


export type QueryReviewsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  input: ReviewsQueryInput;
};


export type QuerySongArgs = {
  id: Scalars['ID']['input'];
};


export type QuerySongsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  input?: InputMaybe<SongsQueryInput>;
};


export type QuerySpotifyTrackArgs = {
  trackUrl: Scalars['String']['input'];
};


export type QueryStatisticsArgs = {
  username?: InputMaybe<Scalars['ID']['input']>;
};


export type QueryUserArgs = {
  username: Scalars['String']['input'];
};


export type QueryUsernameExistsArgs = {
  username: Scalars['String']['input'];
};


export type QueryUsersArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  input?: InputMaybe<UsersQueryInput>;
};

export type Review = {
  __typename?: 'Review';
  createdAt: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  rating: Scalars['Int']['output'];
  song: Song;
  text?: Maybe<Scalars['String']['output']>;
  user: User;
};

export type ReviewConnection = {
  __typename?: 'ReviewConnection';
  nodes: Array<Review>;
  pageInfo: PageInfo;
};

export type ReviewWriteInput = {
  rating: Scalars['Int']['input'];
  text?: InputMaybe<Scalars['String']['input']>;
};

export type ReviewsQueryInput = {
  excludeUsernames?: InputMaybe<Array<Scalars['String']['input']>>;
  songId?: InputMaybe<Scalars['ID']['input']>;
  username?: InputMaybe<Scalars['String']['input']>;
};

export type SetSongFavoriteInput = {
  favorite: Scalars['Boolean']['input'];
  songId: Scalars['ID']['input'];
};

export type Song = Track & {
  __typename?: 'Song';
  artists: Array<Artist>;
  averageRating?: Maybe<Scalars['Float']['output']>;
  createdAt: Scalars['String']['output'];
  createdBy: Scalars['ID']['output'];
  id: Scalars['String']['output'];
  imageUrl: Scalars['String']['output'];
  popularity: Scalars['Int']['output'];
  previewUrl?: Maybe<Scalars['String']['output']>;
  releasedAt: Scalars['String']['output'];
  reviewCount: Scalars['Int']['output'];
  reviews: Array<Review>;
  title: Scalars['String']['output'];
};

export type SongConnection = {
  __typename?: 'SongConnection';
  nodes: Array<Song>;
  pageInfo: PageInfo;
};

export type SongWriteInput = {
  imageUrl: Scalars['String']['input'];
  popularity: Scalars['Int']['input'];
  previewUrl?: InputMaybe<Scalars['String']['input']>;
  releasedAt: Scalars['String']['input'];
  title: Scalars['String']['input'];
};

export type SongsQueryInput = {
  artistIds?: InputMaybe<Array<Scalars['ID']['input']>>;
  createdBy?: InputMaybe<Scalars['ID']['input']>;
  isFavorite?: InputMaybe<Scalars['Boolean']['input']>;
  orderBy?: InputMaybe<Scalars['String']['input']>;
  orderDirection?: InputMaybe<Scalars['String']['input']>;
  searchTerm?: InputMaybe<Scalars['String']['input']>;
  songIds?: InputMaybe<Array<Scalars['ID']['input']>>;
};

export type Statistics = {
  __typename?: 'Statistics';
  reviewsWritten: Scalars['Int']['output'];
  songsAdded: Scalars['Int']['output'];
  songsFavorited: Scalars['Int']['output'];
};

export type Track = {
  artists: Array<Artist>;
  createdAt: Scalars['String']['output'];
  id: Scalars['String']['output'];
  imageUrl: Scalars['String']['output'];
  popularity: Scalars['Int']['output'];
  previewUrl?: Maybe<Scalars['String']['output']>;
  releasedAt: Scalars['String']['output'];
  title: Scalars['String']['output'];
};

export type UpdateReviewInput = {
  data: ReviewWriteInput;
  reviewId: Scalars['ID']['input'];
};

export type User = {
  __typename?: 'User';
  avatarUri: Scalars['String']['output'];
  createdAt: Scalars['String']['output'];
  displayName: Scalars['String']['output'];
  reviews: Array<Review>;
  username: Scalars['String']['output'];
};

export type UserConnection = {
  __typename?: 'UserConnection';
  nodes: Array<User>;
  pageInfo: PageInfo;
};

export type UserWithFavorites = {
  __typename?: 'UserWithFavorites';
  avatarUri: Scalars['String']['output'];
  createdAt: Scalars['String']['output'];
  displayName: Scalars['String']['output'];
  favoriteSongIds: Array<Scalars['ID']['output']>;
  username: Scalars['String']['output'];
};

export type UsersQueryInput = {
  orderBy?: InputMaybe<Scalars['String']['input']>;
  orderDirection?: InputMaybe<Scalars['String']['input']>;
  reviewIds?: InputMaybe<Array<Scalars['ID']['input']>>;
  searchTerm?: InputMaybe<Scalars['String']['input']>;
  userIds?: InputMaybe<Array<Scalars['ID']['input']>>;
};



export type ResolverTypeWrapper<T> = Promise<T> | T;


export type ResolverWithResolve<TResult, TParent, TContext, TArgs> = {
  resolve: ResolverFn<TResult, TParent, TContext, TArgs>;
};
export type Resolver<TResult, TParent = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>, TArgs = Record<PropertyKey, never>> = ResolverFn<TResult, TParent, TContext, TArgs> | ResolverWithResolve<TResult, TParent, TContext, TArgs>;

export type ResolverFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => Promise<TResult> | TResult;

export type SubscriptionSubscribeFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => AsyncIterable<TResult> | Promise<AsyncIterable<TResult>>;

export type SubscriptionResolveFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => TResult | Promise<TResult>;

export interface SubscriptionSubscriberObject<TResult, TKey extends string, TParent, TContext, TArgs> {
  subscribe: SubscriptionSubscribeFn<{ [key in TKey]: TResult }, TParent, TContext, TArgs>;
  resolve?: SubscriptionResolveFn<TResult, { [key in TKey]: TResult }, TContext, TArgs>;
}

export interface SubscriptionResolverObject<TResult, TParent, TContext, TArgs> {
  subscribe: SubscriptionSubscribeFn<any, TParent, TContext, TArgs>;
  resolve: SubscriptionResolveFn<TResult, any, TContext, TArgs>;
}

export type SubscriptionObject<TResult, TKey extends string, TParent, TContext, TArgs> =
  | SubscriptionSubscriberObject<TResult, TKey, TParent, TContext, TArgs>
  | SubscriptionResolverObject<TResult, TParent, TContext, TArgs>;

export type SubscriptionResolver<TResult, TKey extends string, TParent = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>, TArgs = Record<PropertyKey, never>> =
  | ((...args: any[]) => SubscriptionObject<TResult, TKey, TParent, TContext, TArgs>)
  | SubscriptionObject<TResult, TKey, TParent, TContext, TArgs>;

export type TypeResolveFn<TTypes, TParent = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>> = (
  parent: TParent,
  context: TContext,
  info: GraphQLResolveInfo
) => Maybe<TTypes> | Promise<Maybe<TTypes>>;

export type IsTypeOfResolverFn<T = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>> = (obj: T, context: TContext, info: GraphQLResolveInfo) => boolean | Promise<boolean>;

export type NextResolverFn<T> = () => Promise<T>;

export type DirectiveResolverFn<TResult = Record<PropertyKey, never>, TParent = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>, TArgs = Record<PropertyKey, never>> = (
  next: NextResolverFn<TResult>,
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => TResult | Promise<TResult>;




/** Mapping of interface types */
export type ResolversInterfaceTypes<_RefType extends Record<string, unknown>> = {
  Track:
    | ( Omit<BaseSong, 'artists'> & { artists: Array<_RefType['Artist']> } )
    | ( SongModel )
  ;
};

/** Mapping between all available schema types and the resolvers types */
export type ResolversTypes = {
  AggregatedStatistics: ResolverTypeWrapper<AggregatedStatistics>;
  Artist: ResolverTypeWrapper<ArtistModel>;
  ArtistConnection: ResolverTypeWrapper<Omit<ArtistConnection, 'nodes'> & { nodes: Array<ResolversTypes['Artist']> }>;
  ArtistWriteInput: ArtistWriteInput;
  ArtistsQueryInput: ArtistsQueryInput;
  BaseSong: ResolverTypeWrapper<Omit<BaseSong, 'artists'> & { artists: Array<ResolversTypes['Artist']> }>;
  Boolean: ResolverTypeWrapper<Scalars['Boolean']['output']>;
  CreateReviewInput: CreateReviewInput;
  CreateSongInput: CreateSongInput;
  CreateUserInput: CreateUserInput;
  Float: ResolverTypeWrapper<Scalars['Float']['output']>;
  ID: ResolverTypeWrapper<Scalars['ID']['output']>;
  Int: ResolverTypeWrapper<Scalars['Int']['output']>;
  LoginInput: LoginInput;
  Mutation: ResolverTypeWrapper<Record<PropertyKey, never>>;
  PageInfo: ResolverTypeWrapper<PageInfo>;
  Query: ResolverTypeWrapper<Record<PropertyKey, never>>;
  Review: ResolverTypeWrapper<ReviewModel>;
  ReviewConnection: ResolverTypeWrapper<Omit<ReviewConnection, 'nodes'> & { nodes: Array<ResolversTypes['Review']> }>;
  ReviewWriteInput: ReviewWriteInput;
  ReviewsQueryInput: ReviewsQueryInput;
  SetSongFavoriteInput: SetSongFavoriteInput;
  Song: ResolverTypeWrapper<SongModel>;
  SongConnection: ResolverTypeWrapper<Omit<SongConnection, 'nodes'> & { nodes: Array<ResolversTypes['Song']> }>;
  SongWriteInput: SongWriteInput;
  SongsQueryInput: SongsQueryInput;
  Statistics: ResolverTypeWrapper<Statistics>;
  String: ResolverTypeWrapper<Scalars['String']['output']>;
  Track: ResolverTypeWrapper<ResolversInterfaceTypes<ResolversTypes>['Track']>;
  UpdateReviewInput: UpdateReviewInput;
  User: ResolverTypeWrapper<UserModel>;
  UserConnection: ResolverTypeWrapper<Omit<UserConnection, 'nodes'> & { nodes: Array<ResolversTypes['User']> }>;
  UserWithFavorites: ResolverTypeWrapper<UserWithFavorites>;
  UsersQueryInput: UsersQueryInput;
};

/** Mapping between all available schema types and the resolvers parents */
export type ResolversParentTypes = {
  AggregatedStatistics: AggregatedStatistics;
  Artist: ArtistModel;
  ArtistConnection: Omit<ArtistConnection, 'nodes'> & { nodes: Array<ResolversParentTypes['Artist']> };
  ArtistWriteInput: ArtistWriteInput;
  ArtistsQueryInput: ArtistsQueryInput;
  BaseSong: Omit<BaseSong, 'artists'> & { artists: Array<ResolversParentTypes['Artist']> };
  Boolean: Scalars['Boolean']['output'];
  CreateReviewInput: CreateReviewInput;
  CreateSongInput: CreateSongInput;
  CreateUserInput: CreateUserInput;
  Float: Scalars['Float']['output'];
  ID: Scalars['ID']['output'];
  Int: Scalars['Int']['output'];
  LoginInput: LoginInput;
  Mutation: Record<PropertyKey, never>;
  PageInfo: PageInfo;
  Query: Record<PropertyKey, never>;
  Review: ReviewModel;
  ReviewConnection: Omit<ReviewConnection, 'nodes'> & { nodes: Array<ResolversParentTypes['Review']> };
  ReviewWriteInput: ReviewWriteInput;
  ReviewsQueryInput: ReviewsQueryInput;
  SetSongFavoriteInput: SetSongFavoriteInput;
  Song: SongModel;
  SongConnection: Omit<SongConnection, 'nodes'> & { nodes: Array<ResolversParentTypes['Song']> };
  SongWriteInput: SongWriteInput;
  SongsQueryInput: SongsQueryInput;
  Statistics: Statistics;
  String: Scalars['String']['output'];
  Track: ResolversInterfaceTypes<ResolversParentTypes>['Track'];
  UpdateReviewInput: UpdateReviewInput;
  User: UserModel;
  UserConnection: Omit<UserConnection, 'nodes'> & { nodes: Array<ResolversParentTypes['User']> };
  UserWithFavorites: UserWithFavorites;
  UsersQueryInput: UsersQueryInput;
};

export type AggregatedStatisticsResolvers<ContextType = Ctx, ParentType extends ResolversParentTypes['AggregatedStatistics'] = ResolversParentTypes['AggregatedStatistics']> = {
  communityStats?: Resolver<ResolversTypes['Statistics'], ParentType, ContextType>;
  userStats?: Resolver<Maybe<ResolversTypes['Statistics']>, ParentType, ContextType>;
};

export type ArtistResolvers<ContextType = Ctx, ParentType extends ResolversParentTypes['Artist'] = ResolversParentTypes['Artist']> = {
  averageRating?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  genres?: Resolver<Array<ResolversTypes['String']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  imageUrl?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  popularity?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  songCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
};

export type ArtistConnectionResolvers<ContextType = Ctx, ParentType extends ResolversParentTypes['ArtistConnection'] = ResolversParentTypes['ArtistConnection']> = {
  nodes?: Resolver<Array<ResolversTypes['Artist']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
};

export type BaseSongResolvers<ContextType = Ctx, ParentType extends ResolversParentTypes['BaseSong'] = ResolversParentTypes['BaseSong']> = {
  artists?: Resolver<Array<ResolversTypes['Artist']>, ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  imageUrl?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  popularity?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  previewUrl?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  releasedAt?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  title?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type MutationResolvers<ContextType = Ctx, ParentType extends ResolversParentTypes['Mutation'] = ResolversParentTypes['Mutation']> = {
  createReview?: Resolver<ResolversTypes['Review'], ParentType, ContextType, RequireFields<MutationCreateReviewArgs, 'input'>>;
  createSong?: Resolver<ResolversTypes['BaseSong'], ParentType, ContextType, RequireFields<MutationCreateSongArgs, 'input'>>;
  login?: Resolver<ResolversTypes['UserWithFavorites'], ParentType, ContextType, RequireFields<MutationLoginArgs, 'input'>>;
  logout?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  register?: Resolver<ResolversTypes['User'], ParentType, ContextType, RequireFields<MutationRegisterArgs, 'input'>>;
  setSongFavorite?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType, RequireFields<MutationSetSongFavoriteArgs, 'input'>>;
  updateReview?: Resolver<ResolversTypes['Review'], ParentType, ContextType, RequireFields<MutationUpdateReviewArgs, 'input'>>;
};

export type PageInfoResolvers<ContextType = Ctx, ParentType extends ResolversParentTypes['PageInfo'] = ResolversParentTypes['PageInfo']> = {
  endCursor?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  hasNextPage?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
};

export type QueryResolvers<ContextType = Ctx, ParentType extends ResolversParentTypes['Query'] = ResolversParentTypes['Query']> = {
  artist?: Resolver<Maybe<ResolversTypes['Artist']>, ParentType, ContextType, RequireFields<QueryArtistArgs, 'id'>>;
  artists?: Resolver<ResolversTypes['ArtistConnection'], ParentType, ContextType, Partial<QueryArtistsArgs>>;
  averageRating?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType, RequireFields<QueryAverageRatingArgs, 'songId'>>;
  me?: Resolver<Maybe<ResolversTypes['UserWithFavorites']>, ParentType, ContextType>;
  myReview?: Resolver<Maybe<ResolversTypes['Review']>, ParentType, ContextType, RequireFields<QueryMyReviewArgs, 'input'>>;
  reviews?: Resolver<ResolversTypes['ReviewConnection'], ParentType, ContextType, RequireFields<QueryReviewsArgs, 'input'>>;
  song?: Resolver<Maybe<ResolversTypes['Song']>, ParentType, ContextType, RequireFields<QuerySongArgs, 'id'>>;
  songs?: Resolver<ResolversTypes['SongConnection'], ParentType, ContextType, Partial<QuerySongsArgs>>;
  spotifyTrack?: Resolver<Maybe<ResolversTypes['BaseSong']>, ParentType, ContextType, RequireFields<QuerySpotifyTrackArgs, 'trackUrl'>>;
  statistics?: Resolver<ResolversTypes['AggregatedStatistics'], ParentType, ContextType, Partial<QueryStatisticsArgs>>;
  user?: Resolver<Maybe<ResolversTypes['User']>, ParentType, ContextType, RequireFields<QueryUserArgs, 'username'>>;
  usernameExists?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType, RequireFields<QueryUsernameExistsArgs, 'username'>>;
  users?: Resolver<ResolversTypes['UserConnection'], ParentType, ContextType, Partial<QueryUsersArgs>>;
};

export type ReviewResolvers<ContextType = Ctx, ParentType extends ResolversParentTypes['Review'] = ResolversParentTypes['Review']> = {
  createdAt?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  rating?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  song?: Resolver<ResolversTypes['Song'], ParentType, ContextType>;
  text?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  user?: Resolver<ResolversTypes['User'], ParentType, ContextType>;
};

export type ReviewConnectionResolvers<ContextType = Ctx, ParentType extends ResolversParentTypes['ReviewConnection'] = ResolversParentTypes['ReviewConnection']> = {
  nodes?: Resolver<Array<ResolversTypes['Review']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
};

export type SongResolvers<ContextType = Ctx, ParentType extends ResolversParentTypes['Song'] = ResolversParentTypes['Song']> = {
  artists?: Resolver<Array<ResolversTypes['Artist']>, ParentType, ContextType>;
  averageRating?: Resolver<Maybe<ResolversTypes['Float']>, ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  createdBy?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  imageUrl?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  popularity?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  previewUrl?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  releasedAt?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  reviewCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  reviews?: Resolver<Array<ResolversTypes['Review']>, ParentType, ContextType>;
  title?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type SongConnectionResolvers<ContextType = Ctx, ParentType extends ResolversParentTypes['SongConnection'] = ResolversParentTypes['SongConnection']> = {
  nodes?: Resolver<Array<ResolversTypes['Song']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
};

export type StatisticsResolvers<ContextType = Ctx, ParentType extends ResolversParentTypes['Statistics'] = ResolversParentTypes['Statistics']> = {
  reviewsWritten?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  songsAdded?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  songsFavorited?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
};

export type TrackResolvers<ContextType = Ctx, ParentType extends ResolversParentTypes['Track'] = ResolversParentTypes['Track']> = {
  __resolveType: TypeResolveFn<'BaseSong' | 'Song', ParentType, ContextType>;
};

export type UserResolvers<ContextType = Ctx, ParentType extends ResolversParentTypes['User'] = ResolversParentTypes['User']> = {
  avatarUri?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  displayName?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  reviews?: Resolver<Array<ResolversTypes['Review']>, ParentType, ContextType>;
  username?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
};

export type UserConnectionResolvers<ContextType = Ctx, ParentType extends ResolversParentTypes['UserConnection'] = ResolversParentTypes['UserConnection']> = {
  nodes?: Resolver<Array<ResolversTypes['User']>, ParentType, ContextType>;
  pageInfo?: Resolver<ResolversTypes['PageInfo'], ParentType, ContextType>;
};

export type UserWithFavoritesResolvers<ContextType = Ctx, ParentType extends ResolversParentTypes['UserWithFavorites'] = ResolversParentTypes['UserWithFavorites']> = {
  avatarUri?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  createdAt?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  displayName?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  favoriteSongIds?: Resolver<Array<ResolversTypes['ID']>, ParentType, ContextType>;
  username?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
};

export type Resolvers<ContextType = Ctx> = {
  AggregatedStatistics?: AggregatedStatisticsResolvers<ContextType>;
  Artist?: ArtistResolvers<ContextType>;
  ArtistConnection?: ArtistConnectionResolvers<ContextType>;
  BaseSong?: BaseSongResolvers<ContextType>;
  Mutation?: MutationResolvers<ContextType>;
  PageInfo?: PageInfoResolvers<ContextType>;
  Query?: QueryResolvers<ContextType>;
  Review?: ReviewResolvers<ContextType>;
  ReviewConnection?: ReviewConnectionResolvers<ContextType>;
  Song?: SongResolvers<ContextType>;
  SongConnection?: SongConnectionResolvers<ContextType>;
  Statistics?: StatisticsResolvers<ContextType>;
  Track?: TrackResolvers<ContextType>;
  User?: UserResolvers<ContextType>;
  UserConnection?: UserConnectionResolvers<ContextType>;
  UserWithFavorites?: UserWithFavoritesResolvers<ContextType>;
};

