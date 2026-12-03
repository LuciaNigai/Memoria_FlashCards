package com.lucia.memoria.mapper;

import com.lucia.memoria.dto.local.DeckRequestDTO;
import com.lucia.memoria.dto.local.DeckResponseDTO;
import com.lucia.memoria.model.Deck;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper
public interface DeckMapper {

  @Mapping(target = "userId", source = "user.publicId")
  @Mapping(target = "id", source = "publicId")
  DeckResponseDTO toDTO(Deck deck);

  @Mapping(target = "userId", source = "user.publicId")
  @Mapping(target = "id", source = "publicId")
  DeckRequestDTO toMinimalDTO(Deck deck);
}
